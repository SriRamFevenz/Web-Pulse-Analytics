import posthog, { isPostHogConfigured } from './posthog'

const posthogLog = {
  info(message, attributes) {
    if (!isPostHogConfigured) return

    try {
      posthog.logger.info(message, attributes)
    } catch {
      // Log delivery must not affect the user action that produced it.
    }
  },
}

export default posthogLog
