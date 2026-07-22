import { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'es' | 'en'

type Translations = {
  common: {
    welcome: string
    createAccount: string
    signIn: string
    signUpForFree: string
    alreadyHaveAccount: string
    forgotPassword: string
    emailAddress: string
    password: string
    fullName: string
    submit: string
    loading: string
    error: string
    success: string
    signingIn: string
    creatingAccount: string
    sendingResetLink: string
  }
  auth: {
    login: {
      title: string
      subtitle: string
    }
    signup: {
      title: string
      subtitle: string
    }
    forgotPassword: {
      title: string
      subtitle: string
    }
  }
  welcome: {
    title: string
    subtitle: string
    days: string
    hours: string
    minutes: string
    seconds: string
    user: string
    messages: string
    security: string
    launchCountdown: string
    readyForExclusiveBetaAccess: string
    buildingSomethingAmazing: string
    premiumMicroAppsPortal: string
    platformIsAlmostReady: string
    exclusiveBetaAccess: string
  }
  form: {
    labels: {
      email: string
      password: string
      name: string
    }
    placeholders: {
      email: string
      password: string
      name: string
    }
    links: {
      forgotPassword: string
      login: string
      signup: string
    }
    messages: {
      successLogin: string
      successSignup: string
      successForgotPassword: string
      error: string
    }
  },
}

const es: Translations = {
  common: {
    welcome: 'Bienvenido',
    createAccount: 'Crear Cuenta',
    signIn: 'Iniciar Sesión',
    signUpForFree: 'Registrarse gratis',
    alreadyHaveAccount: '¿Ya tienes una cuenta?',
    forgotPassword: '¿Olvidaste tu contraseña?',
    emailAddress: 'Correo electrónico',
    password: 'Contraseña',
    fullName: 'Nombre completo',
    submit: 'Enviar',
    loading: 'Cargando...',
    error: 'Error',
    success: 'Éxito',
    signingIn: 'Iniciando sesión...',
    creatingAccount: 'Creando cuenta...',
    sendingResetLink: 'Enviando enlace de restablecimiento...',
  },
  auth: {
    login: {
      title: 'Bienvenido de Nuevo',
      subtitle: 'Ingresa tus credenciales para acceder a tu cuenta',
    },
    signup: {
      title: 'Crear Cuenta',
      subtitle: 'Crea tu cuenta para empezar',
    },
    forgotPassword: {
      title: 'Restablecer Contraseña',
      subtitle: 'Ingresa tu correo para restablecer tu contraseña',
    },
  },
  welcome: {
    title: 'Conoce a',
    subtitle: 'Tu portal de micro-apps premium está casi listo. Prepárate para vivir algo especial.',
    days: 'Días',
    hours: 'Horas',
    minutes: 'Minutos',
    seconds: 'Segundos',
    user: 'Perfil de Usuario',
    messages: 'Mensajes',
    security: 'Seguridad',
    launchCountdown: 'Cuenta Regresiva para el Lanzamiento',
    readyForExclusiveBetaAccess: 'Listo para acceso beta exclusivo',
    buildingSomethingAmazing: 'Construyendo algo especial',
    premiumMicroAppsPortal: 'Portal de Micro-Apps Premium',
    platformIsAlmostReady: 'Tu portal de micro-apps premium está casi listo. Prepárate para vivir algo especial.',
    exclusiveBetaAccess: 'Acceso beta exclusivo',
  },
  form: {
    labels: {
      email: 'Correo Electrónico',
      password: 'Contraseña',
      name: 'Nombre',
    },
    placeholders: {
      email: 'tu@correo.com',
      password: '••••••••',
      name: 'Juan Pérez',
    },
    links: {
      forgotPassword: '¿Olvidaste tu contraseña?',
      login: 'Iniciar Sesión',
      signup: 'Crear Cuenta',
    },
    messages: {
      successLogin: 'Has iniciado sesión correctamente.',
      successSignup: 'Tu cuenta ha sido creada.',
      successForgotPassword: 'Revisa tu correo para obtener instrucciones de restablecimiento.',
      error: 'Ocurrió un error inesperado.',
    },
  },
}

const en: Translations = {
  common: {
    welcome: 'Welcome',
    createAccount: 'Create Account',
    signIn: 'Sign In',
    signUpForFree: 'Sign up for free',
    alreadyHaveAccount: 'Already have an account?',
    forgotPassword: 'Forgot password?',
    emailAddress: 'Email address',
    password: 'Password',
    fullName: 'Full name',
    submit: 'Submit',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    signingIn: 'Signing in...',
    creatingAccount: 'Creating account...',
    sendingResetLink: 'Sending reset link...',
  },
  auth: {
    login: {
      title: 'Welcome Back',
      subtitle: 'Enter your credentials to access your account',
    },
    signup: {
      title: 'Create Account',
      subtitle: 'Create your account to get started',
    },
    forgotPassword: {
      title: 'Reset Password',
      subtitle: 'Enter your email to reset your password',
    },
  },
  welcome: {
    title: 'Welcome',
    subtitle: 'Your premium micro-apps portal is almost ready. Get ready to experience something special.',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    user: 'User Profile',
    messages: 'Messages',
    security: 'Security',
    launchCountdown: 'Launch Countdown',
    readyForExclusiveBetaAccess: 'Ready for exclusive beta access',
    buildingSomethingAmazing: 'Building something amazing',
    premiumMicroAppsPortal: 'Premium Micro-Apps Portal',
    platformIsAlmostReady: 'Your premium micro-apps portal is almost ready. Get ready to experience something special.',
    exclusiveBetaAccess: 'Ready for exclusive beta access',
  },
  form: {
    labels: {
      email: 'Email Address',
      password: 'Password',
      name: 'Name',
    },
    placeholders: {
      email: 'you@example.com',
      password: '••••••••',
      name: 'John Doe',
    },
    links: {
      forgotPassword: 'Forgot password?',
      login: 'Sign in',
      signup: 'Sign up',
    },
    messages: {
      successLogin: 'You are now signed in!',
      successSignup: 'Your account has been created!',
      successForgotPassword: 'Check your email for reset instructions.',
      error: 'An unexpected error occurred.',
    },
  },
}

type TranslationKey = keyof Translations

const translations: Record<Language, Translations> = {
  es,
  en,
}

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}.${NestedKeys<T[K]>}`
          : K
        : never
    }[keyof T]

type TranslationPath<T> = {
  [K in keyof T]: T[K] extends object ? `${K}.${NestedKeys<T[K]>}` : K
}[keyof T]

type AllTranslationPaths = TranslationPath<Translations>

type GetTranslationValue<T, K extends string> = K extends `${infer P}.${infer R}`
  ? P extends keyof T
    ? T[P] extends Record<string, any>
      ? K extends `${P}.${NestedKeys<T[P]>}`
        ? GetTranslationValue<T[P], R>
        : never
      : never
    : never
  : K extends keyof T
  ? T[K]
  : never

function getTranslation<T extends Translations, K extends AllTranslationPaths>(
  lang: Language,
  path: K
): GetTranslationValue<T, K> | undefined {
  const keys = path.split('.')
  let value: any = translations[lang]

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key]
    } else {
      return undefined
    }
  }

  return value as GetTranslationValue<T, K> | undefined
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: <T extends Translations, K extends AllTranslationPaths>(path: K) => GetTranslationValue<T, K> | undefined
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')

  const t = <T extends Translations, K extends AllTranslationPaths>(path: K) => {
    return getTranslation<T, K>(language, path)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <button onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="uppercase font-medium">
      {language}
    </button>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const useTranslation = useLanguage

export { LanguageProvider, LanguageSwitcher }
export type { Language, Translations, LanguageContextType }