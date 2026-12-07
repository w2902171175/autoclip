import { Switch } from 'antd'
import { t } from '../../i18n'
import { Segmented } from '../../ui'
import { DEFAULT_WILDCARD_OPTIONS, type WildcardOptions, type WildcardSubtitleAlignment } from './editingStyle'

const ALIGNMENTS = ['left', 'center', 'right'] as const

export default function WildcardOptionsControls({ value, onChange, disabled }: {
  value?: WildcardOptions | null
  onChange: (next: WildcardOptions) => void
  disabled?: boolean
}) {
  const options = value ?? DEFAULT_WILDCARD_OPTIONS
  const maskLabel = t('editing_style.wildcard.local_overlay_only')
  const alignmentLabel = t('editing_style.wildcard.subtitle_alignment')

  return <div className="studio-style-why studio-wildcard-options">
    <div className="studio-wildcard-option">
      <span>{maskLabel}</span>
      <Switch
        size="small"
        aria-label={maskLabel}
        checked={options.local_overlay_only}
        disabled={disabled}
        onChange={local_overlay_only => onChange({ ...options, local_overlay_only })}
      />
    </div>
    <div className="studio-wildcard-option">
      <span>{alignmentLabel}</span>
      <Segmented<WildcardSubtitleAlignment>
        size="sm"
        ariaLabel={alignmentLabel}
        options={ALIGNMENTS.map(alignment => ({ value: alignment, label: t(`editing_style.wildcard.align.${alignment}`) }))}
        value={options.subtitle_alignment}
        disabled={disabled}
        onChange={subtitle_alignment => onChange({ ...options, subtitle_alignment })}
      />
    </div>
  </div>
}
