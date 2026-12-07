import { Switch } from 'antd'
import { t } from '../../i18n'
import { Segmented } from '../../ui'
import { DEFAULT_EDITORIAL_OPTIONS, type EditorialOptions, type EditorialSubtitleAlignment } from './editingStyle'

const ALIGNMENTS = ['left', 'center', 'right'] as const

export default function EditorialOptionsControls({ value, onChange, disabled }: {
  value?: EditorialOptions | null
  onChange: (next: EditorialOptions) => void
  disabled?: boolean
}) {
  const options = value ?? DEFAULT_EDITORIAL_OPTIONS
  const maskLabel = t('editing_style.editorial.local_overlay_only')
  const alignmentLabel = t('editing_style.editorial.subtitle_alignment')

  return <div className="studio-style-why studio-editorial-options">
    <div className="studio-editorial-option">
      <span>{maskLabel}</span>
      <Switch
        size="small"
        aria-label={maskLabel}
        checked={options.local_overlay_only}
        disabled={disabled}
        onChange={local_overlay_only => onChange({ ...options, local_overlay_only })}
      />
    </div>
    <div className="studio-editorial-option">
      <span>{alignmentLabel}</span>
      <Segmented<EditorialSubtitleAlignment>
        size="sm"
        ariaLabel={alignmentLabel}
        options={ALIGNMENTS.map(alignment => ({ value: alignment, label: t(`editing_style.editorial.align.${alignment}`) }))}
        value={options.subtitle_alignment}
        disabled={disabled}
        onChange={subtitle_alignment => onChange({ ...options, subtitle_alignment })}
      />
    </div>
  </div>
}
