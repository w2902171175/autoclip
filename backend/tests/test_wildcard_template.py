from pathlib import Path

from backend.services.studio.models import Draft, ImportOptions
from backend.services.studio.templates.registry import load_folder, override_user_templates_root

ROOT = Path(__file__).resolve().parents[2]


def test_wildcard_has_portable_caption_settings_and_no_global_color_filter():
    spec = load_folder(ROOT / 'templates-catalog' / 'wildcard')
    assert spec.name.zh == '通配风'
    assert spec.base.grade == 'null'
    assert spec.base.scrim is None
    assert spec.default_vars() == {'local_overlay_only': False, 'subtitle_alignment': 'left'}
    assert next(v for v in spec.variables if v.key == 'subtitle_alignment').options == ['left', 'center', 'right']


def test_existing_editorial_options_are_read_without_rejecting_saved_drafts():
    old = {'local_overlay_only': True, 'subtitle_alignment': 'center'}
    draft = Draft.model_validate({
        'id': 'old', 'title': 'Saved draft', 'html_template': 'editorial',
        'scenes': [{'id': 'clip', 'start': 0, 'end': 4}], 'editorial_options': old,
    })
    assert draft.html_template == 'editorial'
    assert draft.wildcard_options.model_dump() == old
    with override_user_templates_root(ROOT / 'templates-catalog'):
        new = ImportOptions.model_validate({
            'html_template': 'wildcard', 'editorial_options': old, 'wildcard_options': {'subtitle_alignment': 'right'},
        })
    assert new.wildcard_options.subtitle_alignment == 'right'
