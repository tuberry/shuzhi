// SPDX-FileCopyrightText: tuberry
// SPDX-License-Identifier: GPL-3.0-or-later

import Gtk from 'gi://Gtk';

import * as UI from './ui.js';
import * as T from './util.js';
import {Key as K} from './const.js';

const {_} = UI;

class ShuzhiPrefs extends UI.Page {
    static {
        T.enrol(this);
    }

    $buildWidgets() {
        return this.$lap(
            [new UI.Check(K.MENU), [_('_Background menu')]],
            [new UI.Check(K.ACT), [_('_Set accent color')]],
            [new UI.Check(K.RFS), [_('_Auto refresh')], new UI.Spin(K.TICK, 10, 300, 30, _('min'))],
            [new UI.Check(K.CLR), [_('_Color name')], new UI.Drop(K.CLST, [_('Watermark'), _('Highlight')], _('Color style')),
                new UI.Font(K.CLFT, {level: Gtk.FontLevel.FACE, tooltipText: _('Color font')})],
            [[_('_Gen picture')], new UI.File(K.PATH, {folder: true, open: true}, {tooltipText: _('Picture location')}),
                new UI.Spin(K.BCK, 0, 60, 1, '', _('Max backups'))],
            [[_('S_ketch style')], new UI.Drop(K.STL, [_('System'), _('Light'), _('Dark')]),
                new UI.Drop(K.DSKT, [_('Luck'), _('Wave'), _('Oval'), _('Blob'), _('Cloud')], _('Dark sketches')),
                new UI.Drop(K.LSKT, [_('Luck'), _('Wave'), _('Oval'), _('Blob'), _('Tree')], _('Light sketches'))],
            [[_('_Motto style')],  new UI.Drop(K.ORNT, [_('Horizontal'), _('Vertical')], _('Motto orientation')),
                new UI.Font(K.FONT, {tooltipText: _('Default font')})],
            [[_('M_otto source')], new UI.Help(({d, h}) => [h(_('Source type illustration')), [
                [_('Text'), _('<a href="%s">Pango markup</a> / plain text or JSON like:').format('https://docs.gtk.org/Pango/pango_markup.html')],
                ['', `<tt>{
  "[hv]?[ld]?text": "${_('(horizontal/vertical and light/dark) markup or text')}",
  "seal": "${_('intagliated seal style text following the above text')}",
  "[ld]?image": "${_('light/dark image file path')}",
}</tt>`],
                [_('Command'), _('script to generate text like above')],
                [_('Online'), _('fallback text for the <a href="%s">jinrishichi</a> API').format('https://github.com/xenv/gushici')],
                [_('Image'), _('path of an image, default to the distro logo')],
            ], h(_('Text placeholder')), d(['{SZ_BGCOLOR}', _('wallpaper background color'), '{SZ_ACCENT_COLOR}', _('system accent color')])]),
            new UI.Entry(K.SRC, '{"htext": "htext"}', ['application/x-executable', 'image/*']),
            new UI.Drop(K.SRCT, [_('Command'), _('Text'), _('Image'), _('Online')], _('Source type'))]);
    }
}

export default class extends UI.Prefs { $klass = ShuzhiPrefs; }
