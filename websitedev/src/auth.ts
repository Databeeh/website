import './auth.css'

type AuthMode = 'signin' | 'signup'

type StoredUser = {
  name: string
  email: string
  salt: string
  passwordHash: string
}

type AuthSession = {
  name: string
  email: string
}

const USERS_KEY = 'orbit.auth.users.v1'
const SESSION_KEY = 'orbit.auth.session.v1'
const PASSWORD_ITERATIONS = 120_000

export function renderAuthPage(app: HTMLDivElement, initialMode: AuthMode) {
  let mode = initialMode
  app.innerHTML = `
    <main class="auth-shell">
      <section class="auth-story" aria-label="Orbit">
        <a class="wordmark auth-wordmark" href="/" aria-label="Orbit home">
          <span class="wordmark-icon" aria-hidden="true">✳</span> ORBIT
        </a>
        <div class="auth-story-art" aria-hidden="true">
          <div class="auth-starfield"></div>
          <div class="auth-orbit auth-orbit-one"></div>
          <div class="auth-orbit auth-orbit-two"></div>
          <div class="auth-orbit auth-orbit-three"></div>
          <div class="auth-world"></div>
          <div class="auth-moon"></div>
        </div>
        <div class="auth-story-copy">
          <p class="eyebrow"><span class="status-dot"></span> A FIELD GUIDE TO THE UNIVERSE</p>
          <h1>Your next<br>great question<br><span>starts here.</span></h1>
          <p>Pick up where your curiosity left off. There’s always more sky to explore.</p>
        </div>
        <p class="auth-story-footer">MADE FOR THE CURIOUS, ON THIS LITTLE PLANET.</p>
      </section>

      <section class="auth-main" aria-labelledby="auth-title">
        <a class="auth-back" href="/">← Back to Orbit</a>
        <div class="auth-card">
          <p class="section-marker"><span>✳</span> MEMBER ACCESS</p>
          <h2 id="auth-title"></h2>
          <p class="auth-intro" id="auth-intro"></p>
          <div class="auth-switch" id="auth-switch"></div>
          <p class="auth-message" id="auth-message" role="status" aria-live="polite" hidden></p>
          <form id="auth-form" class="auth-form"></form>
          <div id="auth-complete" class="auth-complete" hidden></div>
          <p class="auth-demo-note">Demo accounts are stored in this browser only. This frontend-only sign-in is not suitable for real accounts.</p>
        </div>
      </section>
    </main>
  `

  const title = app.querySelector<HTMLElement>('#auth-title')!
  const intro = app.querySelector<HTMLElement>('#auth-intro')!
  const switcher = app.querySelector<HTMLElement>('#auth-switch')!
  const message = app.querySelector<HTMLParagraphElement>('#auth-message')!
  const form = app.querySelector<HTMLFormElement>('#auth-form')!
  const complete = app.querySelector<HTMLDivElement>('#auth-complete')!

  function showMessage(text: string, isError = false) {
    message.textContent = text
    message.classList.toggle('is-error', isError)
    message.hidden = !text
  }

  function renderForm() {
    const isSignup = mode === 'signup'
    title.textContent = isSignup ? 'Create your account.' : 'Welcome back.'
    intro.textContent = isSignup
      ? 'A little space for your curiosity to call home.'
      : 'Sign in and keep exploring the universe.'
    switcher.innerHTML = isSignup
      ? 'Already have an account? <a href="?auth=signin">Sign in</a>'
      : 'New to Orbit? <a href="?auth=signup">Create an account</a>'
    complete.hidden = true
    form.hidden = false
    form.innerHTML = `
      ${isSignup ? `
        <label for="auth-name">Your name</label>
        <input id="auth-name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Ada Lovelace" required>
      ` : ''}
      <label for="auth-email">Email address</label>
      <input id="auth-email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" required>
      <label for="auth-password">Password</label>
      <div class="password-field">
        <input id="auth-password" name="password" type="password" autocomplete="${isSignup ? 'new-password' : 'current-password'}" minlength="8" maxlength="128" placeholder="At least 8 characters" required>
        <button class="password-toggle" type="button" aria-label="Show password" aria-pressed="false">Show</button>
      </div>
      ${isSignup ? `
        <label for="auth-confirm-password">Confirm password</label>
        <input id="auth-confirm-password" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Enter your password again" required>
      ` : ''}
      <button class="auth-submit" type="submit">${isSignup ? 'Create account' : 'Sign in'} <span aria-hidden="true">↗</span></button>
    `
    showMessage('')

    const passwordInput = form.querySelector<HTMLInputElement>('#auth-password')!
    const passwordToggle = form.querySelector<HTMLButtonElement>('.password-toggle')!
    passwordToggle.addEventListener('click', () => {
      const showPassword = passwordInput.type === 'password'
      passwordInput.type = showPassword ? 'text' : 'password'
      passwordToggle.textContent = showPassword ? 'Hide' : 'Show'
      passwordToggle.setAttribute('aria-label', `${showPassword ? 'Hide' : 'Show'} password`)
      passwordToggle.setAttribute('aria-pressed', String(showPassword))
    })
  }

  function renderComplete(session: AuthSession, heading: string) {
    title.textContent = heading
    intro.textContent = `You’re signed in as ${session.email}.`
    switcher.innerHTML = ''
    form.hidden = true
    complete.hidden = false
    complete.innerHTML = `
      <p class="auth-welcome">Welcome, <strong></strong>.</p>
      <a class="auth-submit auth-home-link" href="/">Continue exploring <span aria-hidden="true">↗</span></a>
      <button class="auth-signout" type="button">Sign out</button>
    `
    complete.querySelector('strong')!.textContent = session.name
    complete.querySelector<HTMLButtonElement>('.auth-signout')!.addEventListener('click', () => {
      localStorage.removeItem(SESSION_KEY)
      mode = 'signin'
      renderForm()
    })
  }

  async function getPasswordHash(password: string, salt: ArrayBuffer) {
    if (!window.crypto?.subtle) {
      throw new Error('Secure browser cryptography is unavailable. Open this site on localhost or HTTPS.')
    }

    const key = await window.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits'],
    )
    const derivedBits = await window.crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: PASSWORD_ITERATIONS, hash: 'SHA-256' },
      key,
      256,
    )
    return bytesToHex(new Uint8Array(derivedBits))
  }

  function bytesToHex(bytes: Uint8Array) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
  }

  function readUsers(): StoredUser[] {
    const stored = localStorage.getItem(USERS_KEY)
    if (!stored) return []

    const users: unknown = JSON.parse(stored)
    if (!Array.isArray(users) || !users.every(isStoredUser)) {
      throw new Error('Saved account data is invalid. Clear this site’s local storage and try again.')
    }
    return users
  }

  function isStoredUser(value: unknown): value is StoredUser {
    if (typeof value !== 'object' || value === null) return false
    const user = value as Record<string, unknown>
    return typeof user.name === 'string'
      && typeof user.email === 'string'
      && typeof user.salt === 'string'
      && /^[\da-f]{32}$/i.test(user.salt)
      && typeof user.passwordHash === 'string'
      && /^[\da-f]{64}$/i.test(user.passwordHash)
  }

  function setSession(user: StoredUser): AuthSession {
    const session = { name: user.name, email: user.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return session
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const email = String(data.get('email')).trim().toLowerCase()
    const password = String(data.get('password'))
    const submit = form.querySelector<HTMLButtonElement>('.auth-submit')!
    submit.disabled = true
    showMessage('')

    try {
      const users = readUsers()
      if (mode === 'signup') {
        const name = String(data.get('name')).trim()
        const confirmPassword = String(data.get('confirmPassword'))
        if (!name) {
          showMessage('Please enter your name.', true)
          return
        }
        if (password !== confirmPassword) {
          showMessage('Those passwords don’t match. Please try again.', true)
          return
        }
        if (users.some((user) => user.email === email)) {
          showMessage('An account with that email already exists. Try signing in instead.', true)
          return
        }

        const salt = window.crypto.getRandomValues(new Uint8Array(16))
        const user = {
          name,
          email,
          salt: bytesToHex(salt),
          passwordHash: await getPasswordHash(password, salt.buffer),
        }
        users.push(user)
        localStorage.setItem(USERS_KEY, JSON.stringify(users))
        renderComplete(setSession(user), 'Your account is ready.')
        return
      }

      const user = users.find((item) => item.email === email)
      if (!user) {
        showMessage('Email or password is incorrect.', true)
        return
      }
      const salt = Uint8Array.from(user.salt.match(/.{2}/g) ?? [], (byte) => Number.parseInt(byte, 16))
      if (await getPasswordHash(password, salt.buffer) !== user.passwordHash) {
        showMessage('Email or password is incorrect.', true)
        return
      }
      renderComplete(setSession(user), 'Welcome back.')
    } catch (error) {
      showMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.', true)
    } finally {
      submit.disabled = false
    }
  })

  let savedSession: string | null = null
  let sessionError: string | undefined
  try {
    savedSession = localStorage.getItem(SESSION_KEY)
  } catch (error) {
    sessionError = error instanceof Error ? error.message : 'Could not read the saved sign-in data.'
  }

  if (savedSession) {
    try {
      const session: unknown = JSON.parse(savedSession)
      if (
        typeof session === 'object'
        && session !== null
        && 'name' in session
        && typeof session.name === 'string'
        && 'email' in session
        && typeof session.email === 'string'
      ) {
        renderForm()
        renderComplete({ name: session.name, email: session.email }, 'You’re already signed in.')
        return
      }
      sessionError = 'Saved sign-in data is invalid. Clear this site’s local storage and try again.'
    } catch (error) {
      sessionError = error instanceof Error ? error.message : 'Saved sign-in data is invalid.'
    }
  }

  renderForm()
  if (sessionError) showMessage(sessionError, true)
}
