import zxcvbn from 'zxcvbn'

export type PasswordStrength = 'weak' | 'medium' | 'strong'

export type PasswordCriteria = {
  id: string
  label: string
  met: boolean
}

export function getPasswordCriteria(password: string): PasswordCriteria[] {
  return [
    {
      id: 'length',
      label: 'At least 12 characters',
      met: password.length >= 12,
    },
    {
      id: 'uppercase',
      label: 'One uppercase letter',
      met: /[A-Z]/.test(password),
    },
    {
      id: 'number',
      label: 'One number',
      met: /[0-9]/.test(password),
    },
    {
      id: 'symbol',
      label: 'One symbol (e.g. !@#$%)',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ]
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  if (!password) return 'weak'

  const { score } = zxcvbn(password)
  // zxcvbn score: 0,1 = very weak/weak, 2 = fair, 3 = good, 4 = excellent
  if (score >= 3) return 'strong'
  if (score >= 2) return 'medium'
  return 'weak'
}

export function getStrengthLabel(strength: PasswordStrength): string {
  if (strength === 'strong') return 'Strong password'
  if (strength === 'medium') return 'Okay, but could be stronger'
  return 'Too weak – use at least 8 characters with uppercase, numbers, and symbols'
}

export function getStrengthClass(strength: PasswordStrength): string {
  if (strength === 'strong') return 'strength strength-strong'
  if (strength === 'medium') return 'strength strength-medium'
  return 'strength strength-weak'
}
