<script lang="ts">
  type FormState = 'idle' | 'loading' | 'success' | 'error'

  let name = $state('')
  let email = $state('')
  let message = $state('')
  let vertical = $state<'tech' | 'ai' | 'general'>('general')
  let formState = $state<FormState>('idle')
  let errorMessage = $state('')

  const verticals = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'tech', label: 'Slixk Tech' },
    { value: 'ai', label: 'Slixk AI' },
  ] as const

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault()
    if (formState === 'loading') return

    formState = 'loading'
    errorMessage = ''

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim(), vertical }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error ?? 'Something went wrong. Please try again.')
      }

      formState = 'success'
      name = ''
      email = ''
      message = ''
      vertical = 'general'
    } catch (err) {
      formState = 'error'
      errorMessage = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
    }
  }
</script>

<div class="max-w-[520px] mx-auto">
  {#if formState === 'success'}
    <!-- Success state -->
    <div
      class="rounded-2xl border border-[rgba(21,117,255,0.25)] bg-[rgba(21,117,255,0.06)] p-10 text-center"
      role="status"
      aria-live="polite"
    >
      <div
        class="w-12 h-12 rounded-full bg-[rgba(21,117,255,0.15)] flex items-center justify-center mx-auto mb-4"
        aria-hidden="true"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11l5 5 9-9" stroke="#1575FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h3 class="text-lg font-bold text-white mb-2">Message Sent</h3>
      <p class="text-[rgba(245,245,245,0.55)] text-sm leading-relaxed">
        Thanks for reaching out. We'll get back to you within 1–2 business days.
      </p>
      <button
        onclick={() => { formState = 'idle' }}
        class="mt-6 text-sm font-semibold text-brand-blue hover:text-white transition-colors duration-160"
      >
        Send another message
      </button>
    </div>

  {:else}
    <!-- Form -->
    <form
      onsubmit={handleSubmit}
      novalidate
      class="rounded-2xl border border-[rgba(245,245,245,0.06)] bg-[rgba(245,245,245,0.03)] p-8 space-y-5"
      aria-label="Contact form"
    >

      <!-- Vertical selector -->
      <div>
        <label class="block text-xs font-bold tracking-wide uppercase text-[rgba(245,245,245,0.45)] mb-2" for="vertical">
          I'm interested in
        </label>
        <div class="flex gap-2" role="group" aria-label="Vertical selection">
          {#each verticals as v}
            <button
              type="button"
              onclick={() => { vertical = v.value }}
              class={[
                'flex-1 text-sm font-semibold py-2 px-3 rounded-lg border transition-all duration-160',
                vertical === v.value
                  ? 'bg-[rgba(21,117,255,0.15)] border-[rgba(21,117,255,0.35)] text-white'
                  : 'bg-transparent border-[rgba(245,245,245,0.08)] text-[rgba(245,245,245,0.45)] hover:border-[rgba(245,245,245,0.15)] hover:text-[rgba(245,245,245,0.70)]',
              ].join(' ')}
              aria-pressed={vertical === v.value}
            >
              {v.label}
            </button>
          {/each}
        </div>
      </div>

      <!-- Name -->
      <div>
        <label class="block text-xs font-bold tracking-wide uppercase text-[rgba(245,245,245,0.45)] mb-2" for="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          bind:value={name}
          required
          autocomplete="name"
          placeholder="Your name"
          class={[
            'w-full px-4 py-3 rounded-lg text-sm text-white placeholder-[rgba(245,245,245,0.25)]',
            'bg-[rgba(245,245,245,0.04)] border border-[rgba(245,245,245,0.08)]',
            'focus:outline-none focus:border-[rgba(21,117,255,0.50)] focus:bg-[rgba(21,117,255,0.04)]',
            'transition-colors duration-160',
          ].join(' ')}
        />
      </div>

      <!-- Email -->
      <div>
        <label class="block text-xs font-bold tracking-wide uppercase text-[rgba(245,245,245,0.45)] mb-2" for="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          bind:value={email}
          required
          autocomplete="email"
          placeholder="you@example.com"
          class={[
            'w-full px-4 py-3 rounded-lg text-sm text-white placeholder-[rgba(245,245,245,0.25)]',
            'bg-[rgba(245,245,245,0.04)] border border-[rgba(245,245,245,0.08)]',
            'focus:outline-none focus:border-[rgba(21,117,255,0.50)] focus:bg-[rgba(21,117,255,0.04)]',
            'transition-colors duration-160',
          ].join(' ')}
        />
      </div>

      <!-- Message -->
      <div>
        <label class="block text-xs font-bold tracking-wide uppercase text-[rgba(245,245,245,0.45)] mb-2" for="message">
          Message
        </label>
        <textarea
          id="message"
          bind:value={message}
          required
          rows={4}
          placeholder="Tell us what you're working on…"
          class={[
            'w-full px-4 py-3 rounded-lg text-sm text-white placeholder-[rgba(245,245,245,0.25)]',
            'bg-[rgba(245,245,245,0.04)] border border-[rgba(245,245,245,0.08)]',
            'focus:outline-none focus:border-[rgba(21,117,255,0.50)] focus:bg-[rgba(21,117,255,0.04)]',
            'transition-colors duration-160 resize-none',
          ].join(' ')}
        ></textarea>
      </div>

      <!-- Error message -->
      {#if formState === 'error'}
        <div
          class="text-sm text-[#FF5533] bg-[rgba(255,85,51,0.08)] border border-[rgba(255,85,51,0.20)] rounded-lg px-4 py-3"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage}
        </div>
      {/if}

      <!-- Submit -->
      <button
        type="submit"
        disabled={formState === 'loading' || !name.trim() || !email.trim() || !message.trim()}
        class={[
          'w-full flex items-center justify-center gap-2',
          'text-base font-semibold text-white bg-brand-blue',
          'px-6 py-3.5 rounded-lg tracking-[0.01em]',
          'transition-all duration-160 ease-out-expo',
          'hover:bg-[#2280ff] hover:shadow-[0_0_28px_rgba(21,117,255,0.35)] hover:-translate-y-0.5',
          'active:translate-y-0',
          'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none',
        ].join(' ')}
        aria-label={formState === 'loading' ? 'Sending message…' : 'Send message'}
      >
        {#if formState === 'loading'}
          <svg class="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
            <path d="M8 2a6 6 0 016 6" stroke="white" stroke-width="2" stroke-linecap="round"/>
          </svg>
          Sending…
        {:else}
          Send Message
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8h12M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        {/if}
      </button>

    </form>
  {/if}
</div>
