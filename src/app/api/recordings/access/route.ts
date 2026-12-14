/**
 * GET /api/recordings/access?classId=xxx
 * ─────────────────────────────────────────────────────────────────────────────
 * The security gatekeeper for video playback.
 * Returns the YouTube URL ONLY if the user is authorized.
 *
 * Access Rules (Step 16 — locked in CLASSES_ARCHITECTURE.md):
 *   1. User enrolled in this specific class (confirmed) → GRANTED
 *   2. User has an active membership → GRANTED
 *   3. Otherwise → DENIED
 *
 * Security:
 *   - Requires authenticated session.
 *   - The video link is stored in Supabase (class_recordings), never in Sanity,
 *     because Sanity content is public.
 *   - It is read server-side and returned only if authorized.
 *   - Browser never sees the YouTube URL unless access is granted.
 */

import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { ok, fail, unauthorized, serverError } from '@/lib/api/response'
import { getRecordingVideoId } from '@/lib/recordings'
import { youTubeLink } from '@/utils/youtube'
import { recordingAccessSchema } from '@/lib/security/validation'
import { checkRateLimit, rateLimitExceededResponse, RATE_LIMIT_PRESETS } from '@/lib/security/rateLimit'

export async function GET(req: NextRequest) {
  try {
    // 0. Rate limiting check
    const rateLimit = checkRateLimit(req, RATE_LIMIT_PRESETS.VIDEO_ACCESS)
    if (!rateLimit.allowed) {
      return rateLimitExceededResponse(rateLimit)
    }

    const classIdParam = req.nextUrl.searchParams.get('classId')
    const parsed = recordingAccessSchema.safeParse({ classId: classIdParam })
    if (!parsed.success) {
      return fail(parsed.error.issues[0]?.message || 'Invalid parameters', 400)
    }
    const { classId } = parsed.data

    // 1. Authenticate
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return unauthorized()

    // 2. Check Access Rule 1: Direct class enrollment (confirmed)
    const { data: enrollment } = await supabase
      .from('class_enrollments')
      .select('id')
      .eq('user_id', user.id)
      .eq('class_id', classId)
      .eq('status', 'confirmed')
      .single()

    // 3. Check Access Rule 2: Active membership
    const { data: membership } = await supabase
      .from('memberships')
      .select('id, expires_at')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .order('expires_at', { ascending: false, nullsFirst: false })
      .limit(1)
      .maybeSingle()

    const hasEnrollment = !!enrollment
    const hasMembership = !!membership?.expires_at && new Date(membership.expires_at) > new Date()

    if (!hasEnrollment && !hasMembership) {
      return fail('Access denied. Please enroll in this class or subscribe to a membership.', 403)
    }

    // 4. Access is granted, so read the private video id
    const videoId = await getRecordingVideoId(classId)

    if (!videoId) {
      return fail('Recording is not yet available for this class.', 404)
    }

    return ok({
      recordingUrl: youTubeLink(videoId),
      accessType: hasEnrollment ? 'enrollment' : 'membership',
    })

  } catch {
    return serverError()
  }
}
