import { useTranslation } from 'react-i18next'
import type { SectionId } from '../../constants/navigation'
import { PROFILE } from '../../constants/profile'
import { currentLanguage } from '../../i18n'
import { track } from '../../lib/analytics'
import { Icon } from '../ui/Icon'

interface StatusBarProps {
  active: SectionId
  build: string
}

export function StatusBar({ active, build }: StatusBarProps) {
  const { t } = useTranslation()
  const resume = PROFILE.resume[currentLanguage()]

  return (
    <footer className="status-bar" aria-label={t('statusBar.label')}>
      <span>
        <Icon name="branch" />
        main
      </span>
      <span className="hide-sm">{build}</span>
      <span className="hide-sm">{t(`nav.files.${active}`)}</span>
      <a
        className="status-resume"
        href={`${import.meta.env.BASE_URL}${resume}`}
        download={resume}
        onClick={() => track('resume_download')}
        aria-label={t('statusBar.resumeLabel')}
      >
        <Icon name="download" />
        {t('statusBar.resume')}
      </a>
    </footer>
  )
}
