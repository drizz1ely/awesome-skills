# FigCraft commands index

> Generated file — do not edit by hand.
> Source: `C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe commands --json`
> CLI: `figcraft-cli 0.20.0` · 716 commands · 66 namespaces · generated 2026-12-17
>
> Rerun `python scripts/refresh_command_index.py` after updating FigCraft.
> For a single command, the live CLI is authoritative: `figcraft-cli commands --filter <id>`.

## Namespace summary

| Namespace | Count | Command ids |
| --- | ---: | --- |
| text | 66 | `text.create`, `text.onPath`, `text.pathOptions`, `text.removeFromPath`, `text.bold`, `text.italic`, `text.underline`, `text.strikethrough`, `text.link`, `text.bulletList`, `text.numberList`, `text.alignLeft`, `text.alignCenter`, `text.alignRight`, `text.alignJustify`, `text.wordBreak`, `text.sizeUp`, `text.sizeDown`, `text.weightUp`, `text.weightDown`, `text.lineHeightUp`, `text.lineHeightDown`, `text.trackingUp`, `text.trackingDown`, `text.caseOriginal`, `text.caseUpper`, `text.caseLower`, `text.caseTitle`, `text.caseSmallCaps`, `text.case`, `text.decoration`, `text.listStyle`, `text.wrapStyle`, `text.direction`, `text.directionAuto`, `text.directionLtr`, `text.directionRtl`, `text.paragraphIndent`, `text.paragraphSpacing`, `text.maxLines`, `text.setFeatures`, `text.setVariations`, `text.preview`, `text.endPreview`, `text.set`, `text.calculate`, `text.style`, `text.edit.begin`, `text.edit.insert`, `text.edit.key`, `text.listIndent`, `text.listOutdent`, `text.edit.caret`, `text.edit.selectWord`, `text.edit.selectLine`, `text.edit.preedit`, `text.edit.selection`, `text.edit.end`, `text.openLink`, `text.fonts`, `text.rescanFonts`, `text.loadFont`, `text.missingFonts`, `text.usedFonts`, `text.refit`, `text.fit` |
| view | 50 | `view.zoomIn`, `view.zoomOut`, `view.zoom100`, `view.zoom50`, `view.zoom200`, `view.zoomFit`, `view.zoomSelection`, `view.set`, `view.zoomAt`, `view.get`, `view.prevFrame`, `view.nextFrame`, `view.prevPage`, `view.nextPage`, `view.pixelGrid`, `view.layoutGrids`, `view.rulers`, `view.slices`, `view.comments`, `view.multiplayerCursors`, `view.pan`, `view.outlines`, `view.outlinesSelection`, `view.outlinesHiddenLayers`, `view.outlinesObjectBounds`, `view.maskOutlines`, `view.pixelPreview`, `view.frameOutlines`, `view.proofSrgb`, `view.snapGeometry`, `view.snapObjects`, `view.snapPixel`, `view.toggleUi`, `view.minimize`, `view.autoHideNavBar`, `view.fullscreen`, `view.layers`, `view.assets`, `view.design`, `view.prototype`, `view.designPrototype`, `view.devMode`, `view.leftSidebar`, `view.panelWidths`, `view.nextRegion`, `view.previousRegion`, `view.contextMenu`, `view.themeLight`, `view.themeDark`, `view.themeSystem` |
| vector | 42 | `vector.create`, `vector.flatten`, `vector.outlineStroke`, `vector.reverse`, `vector.fillRule`, `vector.reverseLoop`, `vector.simplify`, `vector.offset`, `vector.join`, `vector.smoothJoin`, `vector.edit.begin`, `vector.edit.end`, `vector.edit.state`, `vector.edit.tool`, `vector.edit.select`, `vector.edit.selectAll`, `vector.edit.moveVertices`, `vector.edit.nudge`, `vector.edit.position`, `vector.edit.setHandle`, `vector.edit.moveHandles`, `vector.edit.mirroring`, `vector.edit.smooth`, `vector.edit.bend`, `vector.edit.addVertex`, `vector.deleteHeal`, `vector.edit.delete`, `vector.edit.cornerRadius`, `vector.edit.strokeCap`, `vector.edit.strokeJoin`, `vector.edit.paint`, `vector.edit.cut`, `vector.edit.erase`, `vector.edit.connect`, `vector.edit.lasso`, `vector.edit.pen`, `vector.edit.penEnd`, `vector.edit.bounds`, `vector.edit.resize`, `vector.edit.rotate`, `vector.edit.transform`, `vector.edit.widthPoint` |
| tool | 36 | `tool.set`, `tool.crosshair`, `tool.place`, `tool.pencilBrush`, `tool.scaleAnchor`, `tool.move`, `tool.scale`, `tool.hand`, `tool.frame`, `tool.section`, `tool.slice`, `tool.rectangle`, `tool.line`, `tool.arrow`, `tool.ellipse`, `tool.polygon`, `tool.star`, `tool.pen`, `tool.pencil`, `tool.text`, `tool.textOnPath`, `tool.comment`, `tool.annotation`, `tool.shapeBuilder`, `tool.sticky`, `tool.mindMap`, `tool.codeBlock`, `tool.shape`, `tool.connector`, `tool.marker`, `tool.highlighter`, `tool.ink`, `tool.pens`, `tool.inkLasso`, `tool.eraser`, `tool.stamp` |
| board | 31 | `board.sticky`, `board.nextSticky`, `board.addConnected`, `board.shape`, `board.connector`, `board.reattach`, `board.reshape`, `board.mindMap`, `board.mindMapAdd`, `board.mindMapLayout`, `board.mindMapOutline`, `board.mindMapMove`, `board.codeBlock`, `board.setLanguage`, `board.link`, `board.linkPreview`, `board.openLink`, `board.label`, `board.stamp`, `board.ink`, `board.setColor`, `board.setStyle`, `board.timer`, `board.timerState`, `board.vote`, `board.voteResults`, `board.grid`, `board.table`, `board.tableEdit`, `board.template`, `board.templates` |
| object | 29 | `object.rename`, `object.batchRename`, `object.toggleVisible`, `object.toggleLock`, `object.unlockAll`, `object.hideOthers`, `object.opacityKeys`, `object.removeFill`, `object.removeStroke`, `object.swapFillStroke`, `object.flipH`, `object.flipV`, `object.rotate180`, `object.rotateLeft`, `object.rotateRight`, `object.group`, `object.ungroup`, `object.frameSelection`, `object.removeFrame`, `object.convertToGroup`, `object.convertToFrame`, `object.convertToSection`, `object.wrapInSection`, `object.resizeToFit`, `object.mask`, `object.releaseMask`, `object.moveToPage`, `object.setThumbnail`, `object.rasterize` |
| file | 27 | `file.new`, `file.newBoard`, `file.open`, `file.openRecent`, `file.fontReport`, `file.save`, `file.saveAs`, `file.markSaved`, `file.export`, `file.exportLayers`, `file.exportSvg`, `file.exportFramesPdf`, `file.exportPrototypeHtml`, `file.import`, `file.placeImage`, `file.close`, `file.refresh`, `file.moveTab`, `file.recover`, `file.rename`, `file.colorProfile`, `file.duplicate`, `file.revert`, `file.saveVersion`, `file.versionHistory`, `file.exportAssets`, `file.newFromTemplate` |
| collab | 23 | `collab.diff`, `collab.host`, `collab.share`, `collab.stop`, `collab.join`, `collab.reconnect`, `collab.leave`, `collab.publish`, `collab.serverInfo`, `collab.manageFile`, `collab.serverFiles`, `collab.report`, `collab.peers`, `collab.follow`, `collab.removePerson`, `collab.cursor`, `collab.cursorChat`, `collab.spotlight`, `collab.files`, `collab.openFile`, `collab.forgetFile`, `collab.recoverFile`, `collab.registerLinks` |
| pref | 23 | `pref.keepTool`, `pref.highlightHover`, `pref.renameDuplicates`, `pref.showDimensions`, `pref.numberKeysOpacity`, `pref.liveDrag`, `pref.scrollWheelZoom`, `pref.invertZoom`, `pref.wheelStepsFields`, `pref.reduceMotion`, `pref.uiScale`, `pref.uiScaleUp`, `pref.uiScaleDown`, `pref.uiScaleReset`, `pref.autoSave`, `pref.startOnHome`, `pref.nudge`, `pref.userName`, `pref.publishServer`, `pref.agents`, `pref.language`, `pref.shortcut`, `pref.shortcutsReset` |
| component | 22 | `component.create`, `component.createMultiple`, `component.createSet`, `component.combineVariants`, `component.addVariant`, `component.exposeInstance`, `component.makeSlot`, `component.removeSlot`, `component.hideWhenPublishing`, `component.detach`, `component.resetInstance`, `component.resetOverride`, `component.goToMain`, `component.pushChanges`, `component.restoreMain`, `component.addProperty`, `component.editProperty`, `component.deleteProperty`, `component.bindProperty`, `component.properties`, `component.list`, `component.playground` |
| proto | 22 | `proto.interaction.add`, `proto.interaction.clear`, `proto.interaction.remove`, `proto.interaction.set`, `proto.flow.add`, `proto.flow.rename`, `proto.flow.remove`, `proto.settings`, `proto.present`, `proto.link`, `proto.preview`, `proto.closePreview`, `proto.presentOptions`, `proto.linkNotice`, `proto.action.add`, `proto.action.set`, `proto.action.remove`, `proto.action.move`, `proto.conditional.addBlock`, `proto.conditional.setCondition`, `proto.conditional.removeBlock`, `proto.evaluate` |
| variable | 22 | `variable.createCollection`, `variable.addMode`, `variable.create`, `variable.set`, `variable.delete`, `variable.bind`, `variable.setMode`, `variable.list`, `variable.update`, `variable.duplicate`, `variable.move`, `variable.sort`, `variable.sortCollections`, `variable.renameMode`, `variable.removeMode`, `variable.moveMode`, `variable.renameCollection`, `variable.deleteCollection`, `variable.resetOverride`, `variable.extendCollection`, `variable.export`, `variable.import` |
| select | 21 | `select.set`, `select.add`, `select.remove`, `select.layersAt`, `select.all`, `select.none`, `select.inverse`, `select.area`, `select.children`, `select.parent`, `select.next`, `select.previous`, `select.matching`, `select.sameFill`, `select.sameStroke`, `select.sameEffect`, `select.sameText`, `select.sameFont`, `select.sameInstance`, `select.sameProperties`, `select.byName` |
| library | 20 | `library.publish`, `library.list`, `library.publishToServer`, `library.add`, `library.usage`, `library.swap`, `library.remove`, `library.updates`, `library.check`, `library.acceptUpdates`, `library.relink`, `library.place`, `library.swapAt`, `library.import`, `library.applyStyle`, `library.importVariable`, `library.bindVariable`, `library.aliasVariable`, `library.setVariableMode`, `library.extendCollection` |
| edit | 17 | `edit.undo`, `edit.redo`, `edit.delete`, `edit.duplicate`, `edit.duplicateAsInstances`, `edit.copy`, `edit.cut`, `edit.paste`, `edit.pasteDesignLayers`, `edit.pasteOver`, `edit.pasteReplace`, `edit.copyProperties`, `edit.pasteProperties`, `edit.findReplace`, `edit.setDefaultProperties`, `edit.repeat`, `edit.pickColor` |
| comment | 15 | `comment.add`, `comment.reply`, `comment.edit`, `comment.react`, `comment.resolve`, `comment.move`, `comment.delete`, `comment.markRead`, `comment.open`, `comment.next`, `comment.zoom`, `comment.link`, `comment.people`, `comment.list`, `comment.prompt` |
| image | 11 | `image.place`, `image.adjust`, `image.replace`, `image.editInPhotoCraft`, `image.syncEdits`, `image.savePreset`, `image.deletePreset`, `image.crop`, `image.vectorize`, `image.data`, `image.presets` |
| plugin | 11 | `plugin.list`, `plugin.import`, `plugin.remove`, `plugin.run`, `plugin.ui`, `plugin.event`, `plugin.close`, `plugin.directory.list`, `plugin.directory.install`, `plugin.directory.publish`, `plugin.directory.unpublish` |
| arrange | 10 | `arrange.spacing`, `arrange.tidy`, `arrange.reorder`, `arrange.packH`, `arrange.packV`, `arrange.roundToPixels`, `arrange.front`, `arrange.forward`, `arrange.backward`, `arrange.back` |
| motion | 10 | `motion.keyframe`, `motion.keyframeMove`, `motion.keyframeDelete`, `motion.keyframeEase`, `motion.clip`, `motion.clipUpdate`, `motion.clipDelete`, `motion.track`, `motion.replace`, `motion.timeline` |
| style | 10 | `style.create`, `style.apply`, `style.detach`, `style.update`, `style.bind`, `style.duplicate`, `style.move`, `style.renameFolder`, `style.delete`, `style.list` |
| page | 9 | `page.add`, `page.select`, `page.rename`, `page.delete`, `page.duplicate`, `page.move`, `page.setBackground`, `page.setOpening`, `page.list` |
| transform | 9 | `transform.nudge`, `transform.nudgeSize`, `transform.move`, `transform.moveTo`, `transform.rotate`, `transform.rotationOrigin`, `transform.setRotationOrigin`, `transform.scale`, `transform.resize` |
| annotation | 8 | `annotation.add`, `annotation.edit`, `annotation.remove`, `annotation.list`, `annotation.categories`, `annotation.addCategory`, `annotation.editCategory`, `annotation.removeCategory` |
| inspect | 8 | `inspect.code`, `inspect.readyForDev`, `inspect.assets`, `inspect.properties`, `inspect.designContext`, `inspect.compare`, `inspect.componentCode`, `inspect.contrast` |
| instance | 8 | `instance.create`, `instance.place`, `instance.exposed`, `instance.slotInsert`, `instance.resetSlot`, `instance.swap`, `instance.swapAt`, `instance.setProperties` |
| stroke | 8 | `stroke.add`, `stroke.remove`, `stroke.set`, `stroke.copy`, `stroke.paste`, `stroke.widthProfile`, `stroke.brush`, `stroke.move` |
| version | 8 | `version.list`, `version.restore`, `version.rename`, `version.delete`, `version.preview`, `version.autosave`, `version.exitPreview`, `version.duplicate` |
| branch | 7 | `branch.create`, `branch.list`, `branch.open`, `branch.review`, `branch.updateFromMain`, `branch.merge`, `branch.archive` |
| fill | 7 | `fill.add`, `fill.remove`, `fill.set`, `fill.copy`, `fill.paste`, `fill.pattern`, `fill.move` |
| layout | 7 | `layout.add`, `layout.remove`, `layout.removeAll`, `layout.suggest`, `layout.setTrack`, `layout.fixSweep`, `layout.detachAbsolutes` |
| selection | 7 | `selection.colors`, `selection.setPaint`, `selection.applyColorStyle`, `selection.createColorStyle`, `selection.bindColorVariable`, `selection.detachColor`, `selection.selectColor` |
| align | 6 | `align.left`, `align.hcenter`, `align.right`, `align.top`, `align.vcenter`, `align.bottom` |
| effect | 6 | `effect.add`, `effect.remove`, `effect.set`, `effect.copy`, `effect.paste`, `effect.move` |
| node | 6 | `node.create`, `node.set`, `node.get`, `node.find`, `node.reparent`, `node.reorder` |
| shape | 6 | `shape.rectangle`, `shape.ellipse`, `shape.polygon`, `shape.star`, `shape.line`, `shape.arrow` |
| widget | 6 | `widget.insert`, `widget.click`, `widget.setText`, `widget.menu`, `widget.hover`, `widget.list` |
| bool | 5 | `bool.union`, `bool.subtract`, `bool.intersect`, `bool.exclude`, `bool.flatten` |
| codeConnect | 5 | `codeConnect.list`, `codeConnect.set`, `codeConnect.remove`, `codeConnect.export`, `codeConnect.import` |
| design | 5 | `design.audit`, `design.fix`, `design.assert`, `design.configure`, `design.rules` |
| doc | 5 | `doc.switch`, `doc.nextTab`, `doc.previousTab`, `doc.list`, `doc.home` |
| guide | 5 | `guide.add`, `guide.move`, `guide.remove`, `guide.select`, `guide.clear` |
| dev | 4 | `dev.resolveChange`, `dev.compare`, `dev.focus`, `dev.unfocus` |
| devResource | 4 | `devResource.add`, `devResource.edit`, `devResource.remove`, `devResource.list` |
| help | 4 | `help.shortcuts`, `help.about`, `help.page`, `help.gettingStarted` |
| icons | 4 | `icons.libraries`, `icons.download`, `icons.search`, `icons.insert` |
| shapeBuilder | 4 | `shapeBuilder.regions`, `shapeBuilder.merge`, `shapeBuilder.remove`, `shapeBuilder.mode` |
| devMode | 3 | `devMode.addMeasurement`, `devMode.removeMeasurement`, `devMode.measurements` |
| export | 3 | `export.add`, `export.update`, `export.remove` |
| frame | 3 | `frame.create`, `frame.swapOrientation`, `frame.presets` |
| grid | 3 | `grid.add`, `grid.remove`, `grid.move` |
| responsive | 3 | `responsive.set`, `responsive.rule`, `responsive.list` |
| app | 2 | `app.preferences`, `app.actions` |
| distribute | 2 | `distribute.horizontal`, `distribute.vertical` |
| font | 2 | `font.download`, `font.downloads` |
| layers | 2 | `layers.collapseAll`, `layers.reparent` |
| libraries | 2 | `libraries.open`, `libraries.publish` |
| measure | 2 | `measure.distances`, `measure.padding` |
| plugins | 2 | `plugins.runLast`, `plugins.manage` |
| window | 2 | `window.new`, `window.focus` |
| command | 1 | `command.batch` |
| data | 1 | `data.fill` |
| paint | 1 | `paint.documentColors` |
| section | 1 | `section.toggleContents` |
| session | 1 | `session.restore` |
| template | 1 | `template.list` |

## Commands by namespace

### text (66)

- `text.alignCenter` — Align center
  - params: `{ids?}`
  - shortcut Alt+Cmd+T, menu Text/Alignment
- `text.alignJustify` — Justify
  - params: `{ids?}`
  - shortcut Alt+Cmd+J, menu Text/Alignment
- `text.alignLeft` — Align left
  - params: `{ids?}`
  - shortcut Alt+Cmd+L, menu Text/Alignment
- `text.alignRight` — Align right
  - params: `{ids?}`
  - shortcut Alt+Cmd+R, menu Text/Alignment
- `text.bold` — Bold
  - params: `{ids?}`
  - shortcut Cmd+B, menu Text
- `text.bulletList` — Bulleted list
  - params: `{ids?}  while editing: the selected paragraphs`
  - shortcut Shift+Cmd+8, menu Text
- `text.calculate` — Replace math with result
  - params: ``{ids?}  each text layer whose text is an expression (`12 * 4 + 3`, `(1920 - 2 * 24) / 3`, `spacing * 2` with a number variable, `"Total: " + 3 * 5`, `4 > 3`) gets its value; variables read in the layer's modes; other text is left as it was → {calculated: [{id, text}], skipped: [{id, reason}]}``
  - menu Text
- `text.case` — Letter case
  - params: `{case: original|upper|lower|title|smallCaps, ids?}`
- `text.caseLower` — Lowercase
  - params: `{ids?}`
  - menu Text/Case
- `text.caseOriginal` — Original case
  - params: `{ids?}`
  - menu Text/Case
- `text.caseSmallCaps` — Small caps
  - params: `{ids?}`
- `text.caseTitle` — Title case
  - params: `{ids?}`
  - menu Text/Case
- `text.caseUpper` — Uppercase
  - params: `{ids?}`
  - menu Text/Case
- `text.create` — Text
  - params: `{text | characters, x?, y? (ignored inside an auto layout parent unless props.absolute is true, which keeps the transform they set), parent?, index?, name? (default: the first line), width? (fixed width wraps), props? (fontSize, fontWeight, fontFamily, …), select? (default true)}`
- `text.decoration` — Decoration
  - params: `{decoration: none|underline|strikethrough, ids?}`
- `text.direction` — Text direction
  - params: `{direction: auto|ltr|rtl, ids?}  the base direction of the paragraphs (while editing: the selected ones): auto goes by the first letter with a direction, ltr runs them left to right and rtl right to left whatever their letters (Text ▸ Text direction)`
- `text.directionAuto` — Text direction: auto
  - params: `{ids?}  while editing: the selected paragraphs`
  - menu Text/Text direction
- `text.directionLtr` — Text direction: left to right
  - params: `{ids?}  while editing: the selected paragraphs`
  - menu Text/Text direction
- `text.directionRtl` — Text direction: right to left
  - params: `{ids?}  while editing: the selected paragraphs`
  - menu Text/Text direction
- `text.edit.begin` — Edit text
  - params: `{id, caret? (char index; default select all)}`
  - not undoable
- `text.edit.caret` — Set caret
  - params: `{index, extend?}`
  - not undoable
- `text.edit.end` — Stop editing text
  - params: `{}`
  - not undoable
- `text.edit.insert` — Type text
  - params: `{text}`
- `text.edit.key` — Text key
  - params: `{key: Backspace|Delete|Left|Right|Up|Down|Home|End|Enter|Tab|Escape|SelectAll, shift?, alt?, cmd?}  in a list, Tab nests the item and Shift+Tab, Enter on an empty item or Backspace at its start move it out; in a code block, Tab types two spaces and Enter keeps the line's indent; elsewhere Tab and Shift+Tab edit the next or previous text layer of the frame in reading order (rows top to bottom, each left to right), all of it selected, and do nothing at the last and the first (in a board object or a widget's field Tab types a tab)`
- `text.edit.preedit` — Compose text (IME)
  - params: `{text (empty = cancel), cursor? (chars into text)}; shown at the caret, committed by text.edit.insert`
  - not undoable
- `text.edit.selectLine` — Select line
  - params: `{index}`
  - not undoable
- `text.edit.selectWord` — Select word
  - params: `{index}`
  - not undoable
- `text.edit.selection` — Text selection
  - params: `{}`
  - not undoable
- `text.endPreview` — End text preview
  - params: `{}  puts the document back as it was before text.preview → {ended}`
  - not undoable
- `text.fit` — Fit text to its box
  - params: `{ids? (text layers; default the selection), maxLines? (default: no limit but the box height), minSize? (smallest font size, px; default 60% of the current), orphans? (avoid a one-word last line; default true)}  needs a fixed width (fixed or auto-height text)  → {fitted: [{id, fontSize, lines, fits, orphan}]}`
- `text.fonts` — List fonts
  - params: `{family? (list its styles), style?, features? (the face's OpenType features), axes? (the face's variation axes and named instances), downloadable? (instead: the font store's families that aren't installed; font.download gets one), query? (with downloadable: only those with this in their name)}`
  - not undoable
- `text.italic` — Italic
  - params: `{ids?}`
  - shortcut Cmd+I, menu Text
- `text.lineHeightDown` — Decrease line height
  - params: `{ids?}`
  - shortcut Alt+Shift+,, menu Text/Adjust
- `text.lineHeightUp` — Increase line height
  - params: `{ids?}`
  - shortcut Alt+Shift+., menu Text/Adjust
- `text.link` — Create link
  - params: `{url, ids?}  linked text is underlined unless it has a decoration of its own (Underline takes it off again)`
  - shortcut Shift+Cmd+U, menu Text
- `text.listIndent` — Indent list
  - params: `{}  while editing: the selected list items a level deeper`
  - shortcut Cmd+]
- `text.listOutdent` — Outdent list
  - params: `{}  while editing: the selected list items a level out`
  - shortcut Cmd+[
- `text.listStyle` — List style
  - params: `{style | list: none|bulleted|numbered, ids?}  while editing: the selected paragraphs`
- `text.loadFont` — Load font file
  - params: `{path | data (base64)}  adds a font file (.ttf, .otf, .ttc, .otc; every face of a collection) to this session's fonts without installing it; the open document's auto-sizing text in its families fits it (text.refit) → {families, refitted: [ids]}`
- `text.maxLines` — Max lines
  - params: `{lines (0 = no limit; truncates: auto-height and auto-width text hug up to that many lines, fixed-size text becomes a truncating box), ids?}`
- `text.missingFonts` — Missing fonts
  - params: `{}  fonts the open document names that aren't installed (text layers, styled ranges, text styles, font family variables); the app shows them → {families: [{family, layers, source (the font store source font.download gets it from, or null)}]}`
  - not undoable, menu Text
- `text.numberList` — Numbered list
  - params: `{ids?}  while editing: the selected paragraphs`
  - shortcut Shift+Cmd+7, menu Text
- `text.onPath` — Text on path
  - params: `{text? (text layer), path? (vector or shape layer; default: the selected text and other layer), start? (0..1 along the path), flip?}  the text follows the path and takes its effects and its fills when one shows, and the path layer is removed → {id}`
- `text.openLink` — Open link
  - params: `{}  while editing: the link at the caret (the selection's start) goes to the UI to open, as Alt+Enter does ("press Option Return / Alt Enter to activate a focused link"); only a web or mail link opens → {url} ({url: null}: no link there)`
  - shortcut Alt+Enter, not undoable
- `text.paragraphIndent` — Paragraph indent
  - params: `{indent (px), ids?}`
- `text.paragraphSpacing` — Paragraph spacing
  - params: `{spacing (px), ids?}`
- `text.pathOptions` — Text path options
  - params: `{start? (0..1 along the path), flip?, ids?}  for text on a path`
- `text.preview` — Preview a change
  - params: `{command: style.apply|library.applyStyle|selection.applyColorStyle|variable.bind|library.bindVariable|selection.bindColorVariable|text.setVariations|text.style|node.set|fill.set|stroke.set|selection.setPaint|style.update, params}  shows what the command would do on the canvas without an undo step (a hovered font family or style, style or colour variable, named instance, blend mode, or a dragged axis slider), in place of an earlier preview; text.endPreview or any other command ends it, so running the command for real commits it as one undo step`
  - not undoable
- `text.refit` — Fit text to fonts
  - params: `{ids? (these layers and the text in them; default: the whole document)}  auto-sizing text measures its box again, e.g. a box measured in a fallback font while its family was missing → {refitted: [ids whose size changed]}`
- `text.removeFromPath` — Remove text from path
  - params: `{ids?}  text on a path back to a line of auto-width text`
- `text.rescanFonts` — Rescan installed fonts
  - params: `{}  walks the system font folders again, for fonts installed while the app runs; the open document's auto-sizing text in the families that gained faces (new ones, or styles installed since) fits them (text.refit) → {added: [families that were unknown], refitted: [ids]}`
- `text.set` — Set text
  - params: `{id?, characters | text}`
- `text.setFeatures` — OpenType features
  - params: `{features: {tag: bool | null (font default)}, replace? (clear others first), id?/ids?}`
- `text.setVariations` — Variable font axes
  - params: `{variations: {axis: number | null (style default)}, replace? (clear others first), id?/ids?}; while editing: the selected range`
- `text.sizeDown` — Decrease font size
  - params: `{ids?}`
  - shortcut Shift+Cmd+,, menu Text/Adjust
- `text.sizeUp` — Increase font size
  - params: `{ids?}`
  - shortcut Shift+Cmd+., menu Text/Adjust
- `text.strikethrough` — Strikethrough
  - params: `{ids?}`
  - shortcut Shift+Cmd+X, menu Text
- `text.style` — Style text range
  - params: `{id?, start?, end?, fontFamily?, fontStyle?, fontWeight?, fontVariations? | variationSettings?, fontSize?, lineHeight?, letterSpacing?, textDecoration?, textDecorationStyle?, textDecorationThickness?, textDecorationOffset?, textDecorationSkipInk?, textDecorationColor?, textCase?, textPosition? (none|superscript|subscript), hyperlink?, textFills?}`
- `text.trackingDown` — Decrease letter spacing
  - params: `{ids?}`
  - shortcut Alt+,, menu Text/Adjust
- `text.trackingUp` — Increase letter spacing
  - params: `{ids?}`
  - shortcut Alt+., menu Text/Adjust
- `text.underline` — Underline
  - params: `{ids?}`
  - shortcut Cmd+U, menu Text
- `text.usedFonts` — Used fonts
  - params: `{}  each family and style the open document's text is set in, with what the file recorded about it when it was opened (the face it was saved with and where to download it; saving writes a new record to the file, not to the open document) and how the face here compares → {fonts: [{family, style, recorded: {postscript, version, source}, here: {postscript, version} or null, match: exact|otherVersion|installed (nothing recorded to compare)|missing}], complete: false when bindings had too many mode combinations to try them all}`
  - not undoable
- `text.weightDown` — Decrease font weight
  - params: `{ids?}`
  - shortcut Alt+Cmd+,, menu Text/Adjust
- `text.weightUp` — Increase font weight
  - params: `{ids?}`
  - shortcut Alt+Cmd+., menu Text/Adjust
- `text.wordBreak` — Word breaking
  - params: `{mode: normal|keepAll (Korean wraps word by word), ids?, all? (every text layer; ids and all are exclusive)}`
- `text.wrapStyle` — Wrap style
  - params: `{style: auto|balance|pretty, ids?}  where lines break when the text wraps (while editing: the selected paragraphs; else the whole layer): Auto fits as many words as fit on each line, Balance makes the lines close to the same length, Pretty keeps lines full but leaves no one word alone on the last`

### view (50)

- `view.assets` — Assets panel
  - params: `{}`
  - shortcut Alt+2, not undoable, menu View/Panels
- `view.autoHideNavBar` — Auto-hide navigation bar
  - params: `{on?}  hides the icon bar at the window's edge (Main menu, File, Assets, Variables): the canvas takes its width, and the bar shows over the layers panel while the pointer is at that edge; kept in the preferences → {on}`
  - not undoable, menu View/Panels
- `view.comments` — Comments
  - params: `{on?}`
  - shortcut Shift+C, not undoable, menu View
- `view.contextMenu` — Show context menu
  - params: `{}  the selection's context menu at its layer row (when the layers panel has the keyboard) or on the canvas; the menu takes the keyboard`
  - shortcut Shift+F10, not undoable
- `view.design` — Design panel
  - params: `{}`
  - shortcut Alt+8, not undoable, menu View/Panels
- `view.designPrototype` — Switch between Design and Prototype
  - params: `{}`
  - shortcut Shift+E, not undoable
- `view.devMode` — Developer Mode
  - params: `{}`
  - shortcut Shift+D, not undoable
- `view.frameOutlines` — Frame outlines
  - params: `{on?}`
  - not undoable, menu View
- `view.fullscreen` — Full screen
  - params: `{on?}  the window fills the screen (the desktop app; a no-op headless)`
  - shortcut F11, not undoable, menu View
- `view.get` — Get view
  - params: `{}`
  - not undoable
- `view.layers` — Layers panel
  - params: `{}`
  - shortcut Alt+1, not undoable, menu View/Panels
- `view.layoutGrids` — Layout grids
  - params: `{on?}`
  - shortcut Shift+G, not undoable, menu View
- `view.leftSidebar` — Show/Hide left sidebar
  - params: `{}`
  - not undoable
- `view.maskOutlines` — Mask outlines
  - params: `{on?}`
  - not undoable, menu View
- `view.minimize` — Minimize the interface
  - params: `{on?}  collapses the navigation bar and both sidebars and keeps the toolbar (Shift+Cmd/Ctrl+\, the Minimize button by the file name); the right sidebar shows while something is selected`
  - shortcut Shift+Cmd+\, not undoable
- `view.multiplayerCursors` — Multiplayer cursors
  - params: `{on?}  others' cursors in a live session`
  - shortcut Alt+Cmd+\, not undoable, menu View
- `view.nextFrame` — Zoom to next frame
  - params: `{}`
  - shortcut N, not undoable, menu View
- `view.nextPage` — Next page
  - params: `{}`
  - shortcut PageDown, not undoable, menu View
- `view.nextRegion` — Focus next region
  - params: `{}`
  - shortcut F6, not undoable
- `view.outlines` — Outlines
  - params: `{on?}`
  - shortcut Shift+Cmd+O, not undoable, menu View/Outlines
- `view.outlinesHiddenLayers` — Include hidden layers in outlines
  - params: `{on?}  outline mode (and outlines for the selection) outlines hidden layers too; they can be clicked there`
  - not undoable, menu View/Outlines
- `view.outlinesObjectBounds` — Include object bounds in outlines
  - params: `{on?}  outline mode also draws each layer's box (groups, text, vectors); a click on a box's edge picks its layer`
  - not undoable, menu View/Outlines
- `view.outlinesSelection` — Outlines for selection
  - params: `{on?}  outline mode for the selected layers only`
  - not undoable, menu View/Outlines
- `view.pan` — Pan the view
  - params: `{dx, dy (arrow-key steps, e.g. 1 or -1), big? (five times as far, like Shift)}`
  - not undoable
- `view.panelWidths` — Reset panel widths
  - params: `{left?, right? (the panels' widths in pixels, kept within their limits)}  without either, both go back to their default width (a double-click on a panel's edge does it for that panel)`
  - not undoable, menu View/Panels
- `view.pixelGrid` — Pixel grid
  - params: `{on?}`
  - shortcut Shift+', not undoable, menu View
- `view.pixelPreview` — Pixel preview
  - params: `{on?, scale? (1|2: rendered pixels per page pixel; turns it on)}`
  - shortcut Ctrl+Alt+P, not undoable, menu View
- `view.prevFrame` — Zoom to previous frame
  - params: `{}`
  - shortcut Shift+N, not undoable, menu View
- `view.prevPage` — Previous page
  - params: `{}`
  - shortcut PageUp, not undoable, menu View
- `view.previousRegion` — Focus previous region
  - params: `{}`
  - shortcut Shift+F6, not undoable
- `view.proofSrgb` — Soft-proof sRGB
  - params: `{on?}  mark the colours of a Display P3 file that sRGB screens and files can't show`
  - not undoable, menu View
- `view.prototype` — Prototype panel
  - params: `{}`
  - shortcut Alt+9, not undoable, menu View/Panels
- `view.rulers` — Rulers
  - params: `{on?}`
  - shortcut Shift+R, not undoable, menu View
- `view.set` — Set view
  - params: `{zoom?, cx?, cy? (page coordinate at the centre), vw?, vh? (viewport size), bottomInset? (height of the strip the bottom toolbar covers)}`
  - not undoable
- `view.slices` — Slices
  - params: `{on?}`
  - not undoable, menu View
- `view.snapGeometry` — Snap to geometry
  - params: `{on?}`
  - not undoable, menu Preferences
- `view.snapObjects` — Snap to objects
  - params: `{on?}`
  - not undoable, menu Preferences
- `view.snapPixel` — Snap to pixel grid
  - params: `{on?}`
  - shortcut Shift+Cmd+', not undoable, menu Preferences
- `view.themeDark` — Dark theme
  - params: `{}`
  - not undoable, menu View/Theme
- `view.themeLight` — Light theme
  - params: `{}`
  - not undoable, menu View/Theme
- `view.themeSystem` — Follow system theme
  - params: `{}`
  - not undoable, menu View/Theme
- `view.toggleUi` — Show/Hide UI
  - params: `{on?}`
  - shortcut Cmd+\, not undoable, menu View/Panels
- `view.zoom100` — Zoom to 100%
  - params: `{}`
  - shortcut Shift+0, not undoable, menu View
- `view.zoom200` — Zoom to 200%
  - params: `{}`
  - not undoable, menu View
- `view.zoom50` — Zoom to 50%
  - params: `{}`
  - not undoable, menu View
- `view.zoomAt` — Zoom tool
  - params: `{x, y (page point kept in place), out? (zoom out a step), width?, height? (an area to fit instead)}`
  - not undoable
- `view.zoomFit` — Zoom to fit
  - params: `{}`
  - shortcut Shift+1, not undoable, menu View
- `view.zoomIn` — Zoom in
  - params: `{}`
  - shortcut Cmd+=, not undoable, menu View
- `view.zoomOut` — Zoom out
  - params: `{}`
  - shortcut Cmd+-, not undoable, menu View
- `view.zoomSelection` — Zoom to selection
  - params: `{}`
  - shortcut Shift+2, not undoable, menu View

### vector (42)

- `vector.create` — Vector
  - params: `{path (SVG path data) | points [[x,y],..], closed?, x?, y? (move the path's own origin: the layer's left/top is x/y plus the box's unscaled offset), width?, height? (scale the path; one keeps its proportion), parent?, index?, name?, props?, select? (default true)}`
- `vector.deleteHeal` — Delete and heal selection
  - params: `{vertices?} (default the selected points of every edited layer)`
  - shortcut Shift+Delete, menu Vector
- `vector.edit.addVertex` — Add point
  - params: `{segment, t (0..1)}`
- `vector.edit.begin` — Edit vector
  - params: `{id? | ids?} (default the selection; several layers are edited at once, the first active; converts shapes to vectors)`
  - not undoable
- `vector.edit.bend` — Bend segment
  - params: `{segment, t (0..1), x, y (page point the curve passes through)}`
- `vector.edit.bounds` — Selected points' bounds
  - params: `{} → {x, y (top-left in the parent's coordinates), width, height (in the vector's axes), corners (page), points}`
  - not undoable
- `vector.edit.connect` — Connect points
  - params: `{a, b} (adds a straight segment)`
- `vector.edit.cornerRadius` — Point corner radius
  - params: `{radius, vertices?}`
- `vector.edit.cut` — Cut path
  - params: `{segment, t?} | {vertex} | {from: [x, y], to: [x, y]} (page: cuts every path the line crosses; parts that come apart move to layers of their own)`
- `vector.edit.delete` — Delete points
  - params: `{vertices?, segments?} (default the selection in every edited layer)`
- `vector.edit.end` — Done editing
  - params: `{}`
  - not undoable
- `vector.edit.erase` — Erase
  - params: `{points: [[x, y], ...] (page), radius? (page units, default 8)} — removes the parts of paths the brush passes over`
- `vector.edit.lasso` — Lasso select
  - params: `{points: [[x, y], ...] (page), add?}`
  - not undoable
- `vector.edit.mirroring` — Handle mirroring
  - params: `{mode: none|angle|angleAndLength, vertices?}`
- `vector.edit.moveHandles` — Move handles
  - params: `{dx, dy (page units), handles?: [[segment, start], ...] (default the selected handles), independent?}`
- `vector.edit.moveVertices` — Move points
  - params: `{vertices?, dx, dy} (local units; default the selected points of every edited layer)`
- `vector.edit.nudge` — Nudge points
  - params: `{dx, dy} (page units; the selected points of every edited layer)`
- `vector.edit.paint` — Paint bucket
  - params: `{x, y} | {points: [[x, y], ...]} (page points: fills or unfills the closed area under the first, and does the same to the areas under the rest, like a drag)`
- `vector.edit.pen` — Pen point
  - params: `{x, y (page), dx?, dy? (handle drag)} — continues from the pen's open end; clicking a point connects to it`
- `vector.edit.penEnd` — End pen path
  - params: `{}`
  - not undoable
- `vector.edit.position` — Point position
  - params: `{x?, y?}: each a number (every selected point's own coordinate becomes it) or {add: n}, {mul: n} or {div: n} (applied to each selected point's own coordinate); in the parent's coordinates`
- `vector.edit.resize` — Resize points
  - params: `{width?, height?, center? (about the centre; default keeps the top-left)} — scales the selected points' box in the vector's axes`
- `vector.edit.rotate` — Rotate points
  - params: `{angle (degrees, counter-clockwise), cx?, cy? (page pivot; default the box centre)}`
- `vector.edit.select` — Select points
  - params: `{vertices?: [i, ...], segments?: [i, ...], handles?: [[segment, start], ...], regions?: [i, ...] (filled regions, with their points), id? (an edited layer, made active), add?}`
  - not undoable
- `vector.edit.selectAll` — Select all points
  - params: `{} (in every edited layer)`
  - not undoable
- `vector.edit.setHandle` — Set handle
  - params: `{segment, start (bool), x, y (local), independent?}`
- `vector.edit.smooth` — Smooth or sharpen points
  - params: `{vertices?, smooth? (default true)}`
- `vector.edit.state` — Vector edit state
  - params: `{} → page-space overlay plus the local network`
  - not undoable
- `vector.edit.strokeCap` — Point stroke cap
  - params: `{cap: none|round|square|lineArrow|triangleArrow|reversedTriangle|circleFilled|diamondFilled|null (the layer's), vertices?} — where the stroke ends at these points`
- `vector.edit.strokeJoin` — Point stroke join
  - params: `{join: miter|bevel|round|null (the layer's), vertices?} — how the stroke turns at these points`
- `vector.edit.tool` — Vector edit tool
  - params: `{tool: move|pen|bend|paint|lasso|cut|eraser|width}`
  - not undoable
- `vector.edit.transform` — Transform points
  - params: `{matrix: [a, b, c, d, e, f] (page space), vertices? (default the selected points)}`
- `vector.edit.widthPoint` — Width point
  - params: ``{action?: add|set|remove, index?, t? (0-1 along the path), width? (px) | scale? (× stroke weight), side? (left|right)} — add needs t (width defaults to the current one); set moves or resizes point `index`; with `side` only that side of the path changes (looking along it): `width` is then the distance from the centre line to that edge and `scale` that side's scale (× stroke weight, as if both sides were that wide)``
- `vector.fillRule` — Set fill rule
  - params: `{ids? | id?, region? (a filled area of a vector; every area when left out), rule: nonZero|evenOdd}`
- `vector.flatten` — Flatten
  - params: `{ids?}`
  - shortcut Alt+Shift+F, menu Object
- `vector.join` — Join selection
  - params: `{ids?} (in vector edit mode: joins the selected points)`
  - shortcut Cmd+J, menu Vector
- `vector.offset` — Offset path
  - params: `{ids?, offset}`
  - menu Vector
- `vector.outlineStroke` — Outline stroke
  - params: `{ids?}`
  - shortcut Alt+Cmd+O, menu Object
- `vector.reverse` — Reverse path direction
  - params: `{ids?}`
  - menu Vector
- `vector.reverseLoop` — Reverse loop
  - params: `{ids? | id?, region, loop} (a loop of a filled area; its direction flips, which changes how the area fills)`
- `vector.simplify` — Simplify vector
  - params: `{ids?, tolerance?}`
  - menu Vector
- `vector.smoothJoin` — Smooth join selection
  - params: `{ids?} (in vector edit mode: joins the selected points smoothly)`
  - shortcut Shift+Cmd+J, menu Vector

### tool (36)

- `tool.annotation` — Annotation
  - params: `{id?|ids?}`
  - shortcut Shift+T, not undoable, menu Tools
- `tool.arrow` — Arrow
  - params: `{}`
  - shortcut Shift+L, not undoable, menu Tools
- `tool.codeBlock` — Code block tool
  - params: `{} (a click places a code block centred there and starts typing in it)`
  - shortcut `, not undoable
- `tool.comment` — Comment
  - params: `{}`
  - shortcut C, not undoable, menu Tools
- `tool.connector` — Connector
  - params: `{style?: straight|elbow|curved} (drag from one object to another)`
  - shortcut X, not undoable
- `tool.crosshair` — Move the placement crosshair
  - params: ``{dx?, dy? (arrow-key steps, e.g. 1 or -1), big? (the large nudge, like Shift)} — the arrows with a shape or frame tool chosen and nothing selected: the first shows the crosshair in the middle of the view, the next move it by the nudge amount; Enter (`tool.place`) puts the object there``
  - not undoable
- `tool.ellipse` — Ellipse
  - params: `{}`
  - shortcut O, not undoable, menu Tools
- `tool.eraser` — Eraser
  - params: `{mode? (stroke: drag over marker and highlighter strokes to remove them whole; point: remove only the part of a stroke under it, cutting it there), size? (the point eraser's: small|medium|large)} → {tool, mode, size}  the Eraser, and its mode and size (kept for the session)`
  - shortcut E, not undoable
- `tool.frame` — Frame
  - params: `{}`
  - shortcut F, not undoable, menu Tools
- `tool.hand` — Hand
  - params: `{}`
  - shortcut H, not undoable, menu Tools
- `tool.highlighter` — Highlighter
  - params: `{color?}`
  - shortcut U, not undoable
- `tool.ink` — Ink
  - params: `{tool? (pencil|marker|highlighter; default the current one), color? (black|gray|red|orange|yellow|green|blue|violet or any colour; the Pencil also takes auto: black, or white on a dark page or frame), weight? (0.1 to 100)} → {tool, color, weight, widths (the five the ink bar offers)}  the ink that tool's new strokes get (omit color and weight to read it)`
  - not undoable
- `tool.inkLasso` — Lasso select
  - params: `{} (draw a loop around marker and highlighter strokes to select them: they then move, take a colour, resize or go together; Shift adds to the selection)`
  - not undoable
- `tool.line` — Line
  - params: `{}`
  - shortcut L, not undoable, menu Tools
- `tool.marker` — Marker
  - params: `{color?}`
  - shortcut M, not undoable
- `tool.mindMap` — Mind map tool
  - params: `{} (a click places a mind map, the first node's text starting at the click, and starts typing in it)`
  - not undoable
- `tool.move` — Move
  - params: `{}`
  - shortcut V, not undoable, menu Tools
- `tool.pen` — Pen
  - params: `{}`
  - shortcut P, not undoable, menu Tools
- `tool.pencil` — Pencil
  - params: `{}`
  - shortcut Shift+P, not undoable, menu Tools
- `tool.pencilBrush` — Pencil brush
  - params: ``{preset? (taper|ink|ribbon|bristle|dots|stars|confetti|leaves | null: plain), spacing?, sizeJitter?, rotationJitter?, scatter?, seed?} (the brush new Pencil strokes get; omit `preset` to read it)``
  - not undoable
- `tool.pens` — Saved pens
  - params: ``{save? (true: keep the Marker's or Highlighter's ink as a pen, in the next free of 3 slots; or a slot, 1–3: one in use to save over, or the next free one), tool? (marker|highlighter: whose ink `save` keeps; default the current tool), use? (1–3: draw with that pen, its tool and ink), remove? (1–3)} → {pens: [{slot, tool, color, weight}], active?}  pens kept with the preferences; omit all to list them``
  - not undoable
- `tool.place` — Place with the tool
  - params: `{tool? (a shape or frame tool; default the current one), x?, y? (its centre, page coords; default the middle of the view)} — what a click with the tool makes, selected (Enter with the tool chosen)`
  - not undoable
- `tool.polygon` — Polygon
  - params: `{}`
  - not undoable, menu Tools
- `tool.rectangle` — Rectangle
  - params: `{}`
  - shortcut R, not undoable, menu Tools
- `tool.scale` — Scale
  - params: `{}`
  - shortcut K, not undoable, menu Tools
- `tool.scaleAnchor` — Scale anchor
  - params: `{anchor?: tl|t|tr|l|c|r|bl|b|br} (the origin of the Scale tool's factor field: the point of the selection that stays put; defaults to c, handle drags pivot on the opposite handle whatever it is; omit to read it)`
  - not undoable
- `tool.section` — Section
  - params: `{}`
  - shortcut Shift+S, not undoable, menu Tools
- `tool.set` — Choose tool
  - params: `{tool: move|scale|hand|frame|section|slice|rectangle|line|arrow|ellipse|polygon|star|pen|pencil|text|comment|annotation|shapeBuilder | on boards: sticky|shape|connector|marker|highlighter|eraser|stamp|mindMap|codeBlock}`
  - not undoable
- `tool.shape` — Shapes
  - params: `{shape?} (a click places a shape with text)`
  - shortcut B, not undoable
- `tool.shapeBuilder` — Shape builder
  - params: `{}`
  - shortcut Shift+M, not undoable, menu Tools
- `tool.slice` — Slice
  - params: `{}`
  - shortcut S, not undoable, menu Tools
- `tool.stamp` — Stamp
  - params: `{stamp?} (a click places the stamp)`
  - shortcut W, not undoable
- `tool.star` — Star
  - params: `{}`
  - not undoable, menu Tools
- `tool.sticky` — Sticky note
  - params: `{color?} (a click places a sticky and starts typing in it)`
  - shortcut Q, not undoable
- `tool.text` — Text
  - params: `{}`
  - shortcut T, not undoable, menu Tools
- `tool.textOnPath` — Text on a path
  - params: `{}  a click on a shape's or vector's path puts new text on it`
  - not undoable

### board (31)

- `board.addConnected` — Add connected shape
  - params: ``{id? (a sticky or shape; default the selected or edited one), side?: right|below|left|above (default right), at? ([x, y] on the page: the next one's centre, anywhere, instead of its place on that side; the connector then leaves by `side` and arrives by the side facing it), shape? (sticky or a board.shape kind: what the next one is; default the same kind as this one; a shape after a shape keeps its size), edit? (start typing in it; default false)} → {id, text, connector}  the next one of the same kind, size and colour on that side, joined by a connector``
- `board.codeBlock` — Code block
  - params: `{x?, y? (its top-left in the parent; default a four-line block centred in the view), language? (bash|cpp|css|go|graphql|html|javascript|json|kotlin|plainText|python|ruby|rust|sql|swift|typescript; default typescript), text?, width? (210 to 100000; default 576), parent?, edit? (start typing in it; default false)} → {id, text, language}  a dark panel holding monospace text: as wide as it is made, as tall as its lines (four at least)`
- `board.connector` — Connector
  - params: `{from, to (each a layer id or {x, y} on the page), fromSide?, toSide? (auto|top|right|bottom|left), fromAt?, toAt? ([x, y] on the layer, fractions of its box), style?: straight|elbow|curved, startCap?, endCap? (none|lineArrow|triangleArrow|circleFilled|diamondFilled…; default an arrow at the end), label?} → {id, label?}  a line that follows the layers it joins`
- `board.grid` — Board grid
  - params: ``{style?: dots|lines|graph|none (graph: section paper, a strong line every `major` cells), spacing? (4–512 page units at 100 %), major? (2–12), size? (0.5–4, 1 the usual), contrast? (0.25–4, 1 the usual), reset? (back to the default first); omit all: just read it} → {style, spacing, major, size, contrast}  the board canvas's background grid, kept with the preferences; zoomed out it thins out``
  - not undoable
- `board.ink` — Marker stroke
  - params: `{path (SVG path data on the page) | points [[x,y],..], highlighter? (wide and see-through), color?, weight? (default the tool's, as tool.ink sets them), select? (default true)} → {id}`
- `board.label` — Connector label
  - params: `{id (a connector; default the selection), text (empty removes it)} → {id, label}`
- `board.link` — Link card
  - params: `{url (one http or https address), x?, y? (its top-left in the parent; default centred in the view), parent?} → {id, url}  a card naming the page by its address and site; board.linkPreview fills in its title and picture`
- `board.linkPreview` — Link preview
  - params: `{id? (a link card; default the selection)} → {id, title, site, picture}  reads the page (desktop app only; a few seconds at most) and shows its title, site and picture on the card; without the network it fails and the card stays as it was`
- `board.mindMap` — Mind map
  - params: `{x?, y? (the first node's top-left in the parent; default the middle of the view), text? (default Topic), children? (their texts, at most 20; default Idea 1, Idea 2, Idea 3), parent?, edit? (start typing in the first node; default false)} → {id, text, children: [{id, text, connector}...]}  a first node with children on its right, joined by branches; the map lays itself out`
- `board.mindMapAdd` — Add mind map node
  - params: `{id? (a mind map node; default the selected or edited one), relation?: child|sibling (default child), text?, edit? (start typing in it; default false)} → {id, text, connector}  a child below the node's other children, or a sibling right after it; the map lays itself out again`
  - shortcut Cmd+Enter
- `board.mindMapLayout` — Mind map layout
  - params: `{id? (a mind map node; default the selected or edited one), layout: right|left|both|down} → {id (the map's first node), layout}  the sides of the first node its map grows on, or down from it as an org chart with right-angled lines: on both, the first half of its children (right ones then left ones, top to bottom) go on the right and the rest on the left; every node keeps its parent and its place among its siblings, and the map lays itself out again`
- `board.mindMapMove` — Move in mind map
  - params: `{id (a mind map node, not a first one), parent? (a mind map node, default its own), index? (its place among the parent's other children in outline order, default the end)} → {id, parent, index}  the node and everything under it hang from that parent there, growing the way of the sibling it lands next to, and the map lays itself out again in that order`
- `board.mindMapOutline` — Mind map outline
  - params: `{id? (a mind map node; default the selected or edited one)} → {rows: [{id, depth, text}]}  the map as an indented list: its first node (depth 0), then every node under it depth first, siblings in the map's order (the right side top to bottom, then the left side, then an org chart's row left to right)`
  - not undoable
- `board.nextSticky` — Next sticky note
  - params: `{id? (a sticky, shape, code block or mind map node; default the selected or edited one), side?: right|below|left|above (default right), edit? (start typing in it; default false)} → {id, text, connector?}  a sticky of the same colour beside a sticky; after a shape, the next shape joined to it by a connector, as board.addConnected; after a code block, the next code block beside it (128 away), as wide and in the same language, not joined; after a mind map node, its next sibling, as board.mindMapAdd {relation: sibling}`
  - shortcut Shift+Cmd+Enter
- `board.openLink` — Open link
  - params: `{id? (a link card; default the selection)} → {id, url}  opens the card's page in the browser`
  - not undoable
- `board.reattach` — Reattach connector
  - params: `{id? (a connector; default the selection), end: from|to, target (a layer id, or {x, y} on the page to leave the end free), side? (auto|top|right|bottom|left), at? ([x, y] on the layer, fractions of its box)} → {id}  moves one end of a connector`
- `board.reshape` — Reshape connector
  - params: `{id? (a connector; default the selection), portion (0 is the first run of an elbow, or a curve's middle), x, y (where it moves to on the page; a first or last run gets an extra run to stay on its end)} → {id}`
- `board.setColor` — Board color
  - params: `{ids?, color (a board colour name or hex)}  stickies and shapes take it as their fill, connectors and ink as their line, mind map nodes as their text colour`
- `board.setLanguage` — Code language
  - params: `{id? | ids? (code blocks; default the selected ones, or the one being typed in), language} → {ids}`
- `board.setStyle` — Board style
  - params: `{ids?, shape? (shapes with text), fontSize? (the text of stickies, shapes, labels and mind nodes; stickies remember it for new ones), style?: straight|elbow|curved, startCap?, endCap? (connectors)}`
- `board.shape` — Shape with text
  - params: `{shape: rectangle|roundedRectangle|ellipse|diamond|triangle|triangleDown|parallelogramRight|parallelogramLeft|trapezoid|pentagon|hexagon|octagon|star|plus|arrowLeft|arrowRight|chevron|speechBubble|database|document|predefinedProcess|manualInput|internalStorage, x, y, width?, height? (default 160), text?, color?, parent?} → {id, text}`
- `board.stamp` — Stamp
  - params: `{x, y (its centre on the page), stamp: thumbsUp|heart|plusOne|star|question|check} → {id}  a badge with your name on hover`
- `board.sticky` — Sticky note
  - params: `{x, y (its top-left, in the parent), text?, color? (yellow|orange|red|pink|violet|blue|green|gray or hex; default the sticky tool's), fontSize? (1 to 1000; default the sticky tool's, 16 at first), author? (a name, or false for none; default yours), parent?} → {id, text}`
- `board.table` — Table
  - params: ``{rows?, columns? (default 3 × 3, or the size of `cells`; at most 50 × 20), cells? ([[text…]…] row by row), x?, y? (its top-left on the page; default centred in the view)} → {id, rows, columns, cells: [[text id…]…]}``
- `board.tableEdit` — Edit table
  - params: `{id? (a table or a layer in one; default the selection), action: addRow|addColumn|removeRow|removeColumn|resizeColumn|resizeRow, index? (where the new one goes, which one goes or which one is sized; default the last), size? (resizeColumn: the column's width, and the table grows or shrinks with it; resizeRow: the row's least height, and it still grows with its text)} → {id, rows, columns, cells}`
- `board.template` — Board template
  - params: `{name (a template id from board.templates), x?, y? (its top-left on the page; default centred in the view)} → {name, ids}  its sections, stickies, shapes, connectors and text, selected`
- `board.templates` — List board templates
  - params: `{} → [{id, name, description, width, height}]`
  - not undoable
- `board.timer` — Timer
  - params: `{action: start|pause|resume|add|stop, minutes? (start: default 5; add: default 1; up to 1440)} → the timer's state (as board.timerState)  one countdown per board, the same for everyone in a live session`
  - not undoable
- `board.timerState` — Timer state
  - params: `{} → {state: off|running|paused|done, left (ms), text (m:ss), ends? (ms since 1970, while running)}`
  - not undoable
- `board.vote` — Voting session
  - params: `{action: start|cast|retract|end|clear|delete, votes? (start: per person, 1–99, default 3), on? (start: all|stickies|selection; default all), ids? (start with on: selection; default the selection), id (cast, retract: the object), index (delete: which kept results, 0 the oldest), voter? (default you)} → the vote's state (as board.voteResults)  one vote at a time; others' votes show once it ends, and its results are kept in the file (the last 20 votes'); clear takes the results off the board, delete removes kept ones`
  - not undoable
- `board.voteResults` — Voting results
  - params: `{voter?} → {state: off|running|ended, votesPerPerson, on, by, left (your votes left), mine [{id, votes}], voters, results? [{id, name, votes, rank, voters: [{voter, name (null: someone who left the live session), votes}]}] (once ended, most votes first, with who voted for each), sessions [{index (in the kept results, 0 the oldest; null for one not kept), onBoard, ended (ms since 1970), votesPerPerson, on, by, results}] (every ended vote's results, newest first)}`
  - not undoable

### object (29)

- `object.batchRename` — Batch rename
  - params: ``{ids?, find? (match; empty: none), regex? (find is a regular expression), replace? (for each match), name? (pattern for the whole name), start? (where $n starts and $N stops; default 1)} codes in replace and name: $& current name (or the match), $` and $' text before and after the match, $1…$9 groups, $n up, $N down, $nnn padded; layers are numbered in stacking order, bottom first``
  - menu Object
- `object.convertToFrame` — Convert to frame
  - params: `{ids?} (groups become frames of the same box in place, their layers staying where they are: no fill, not clipping; sections become frames that keep their fill and don't clip. Frames are left alone; instances, main components, layers inside instances and sections holding sections are refused)`
- `object.convertToGroup` — Convert to group
  - params: `{ids?} (frames become groups in place, their layers staying where they are; what only a frame has goes: auto layout, fills, strokes, corner radius, clipping, layout grids, guides and scrolling. Groups are left alone; instances, main components, layers inside instances and empty frames are refused)`
- `object.convertToSection` — Convert to section
  - params: `{ids?} (frames on the page or in a section become sections in place, keeping their fill and layers; what only a frame has goes: auto layout, clipping, layout grids, guides and scrolling. Sections are left alone; nested frames, instances and main components are refused)`
- `object.flipH` — Flip horizontal
  - params: `{ids?} (in vector edit mode without ids: the selected points)`
  - shortcut Shift+H, menu Object
- `object.flipV` — Flip vertical
  - params: `{ids?} (in vector edit mode without ids: the selected points)`
  - shortcut Shift+V, menu Object
- `object.frameSelection` — Frame selection
  - params: `{ids?, name?}`
  - shortcut Alt+Cmd+G, menu Object
- `object.group` — Group selection
  - params: `{ids?, name?}`
  - shortcut Cmd+G, menu Object
- `object.hideOthers` — Hide other layers
  - params: `{}`
  - menu Object
- `object.mask` — Use as mask
  - params: `{ids?}`
  - shortcut Ctrl+Alt+M, menu Object
- `object.moveToPage` — Move to page
  - params: `{ids?, page}`
  - menu Object
- `object.opacityKeys` — Opacity from number keys
  - params: `{digits ("1"…"9": 10%…90%, "0": 100%; two digits: that percentage, "45" is 45%), ids?}`
- `object.rasterize` — Rasterize selection
  - params: `{ids?, scale? (default 2)}`
  - menu Object
- `object.releaseMask` — Release mask
  - params: `{ids?}`
  - menu Object
- `object.removeFill` — Remove fill
  - params: `{ids?}`
  - shortcut Alt+/, menu Object
- `object.removeFrame` — Remove frame
  - params: `{ids?}`
  - menu Object
- `object.removeStroke` — Remove stroke
  - params: `{ids?}`
  - shortcut Shift+/, menu Object
- `object.rename` — Rename
  - params: `{ids?, name?} (without a name: rename the layer inline in the layers panel)`
  - shortcut Cmd+R, menu Object
- `object.resizeToFit` — Resize to fit
  - params: `{ids?} (frames, sections and components shrink or grow to their contents; the contents stay put)`
  - shortcut Alt+Shift+Cmd+R, menu Object
- `object.rotate180` — Rotate 180°
  - params: `{ids?} (in vector edit mode without ids: the selected points)`
  - menu Object
- `object.rotateLeft` — Rotate 90° left
  - params: `{ids?} (in vector edit mode without ids: the selected points)`
  - menu Object
- `object.rotateRight` — Rotate 90° right
  - params: `{ids?} (in vector edit mode without ids: the selected points)`
  - menu Object
- `object.setThumbnail` — Set as thumbnail
  - params: `{id?}`
  - menu Object
- `object.swapFillStroke` — Swap fill and stroke
  - params: `{ids?}`
  - shortcut Shift+X, menu Object
- `object.toggleLock` — Lock/Unlock selection
  - params: `{ids?, locked?}`
  - shortcut Shift+Cmd+L, menu Object
- `object.toggleVisible` — Show/Hide selection
  - params: `{ids?, visible?}`
  - shortcut Shift+Cmd+H, menu Object
- `object.ungroup` — Ungroup selection
  - params: `{ids?}`
  - shortcut Shift+Cmd+G, menu Object
- `object.unlockAll` — Unlock all layers
  - params: `{} → {unlocked: [ids]} (every locked layer on the current page, nested ones too; refused (Disabled) when none is locked)`
  - menu Object
- `object.wrapInSection` — Wrap in new section
  - params: `{ids?, name?} (layers on the page or in a section; the section wraps them with some room)`

### file (27)

- `file.close` — Close tab
  - params: `{index?, force? (discard unsaved changes)}`
  - shortcut Cmd+W, not undoable, menu File
- `file.colorProfile` — Color profile
  - params: ``{profile?: srgb|displayP3, convert? (default true: convert colour values so colours keep their appearance — a colour calculation's mix keeps its ends exact and its colours in between move slightly; false: keep the values and reinterpret them)}  without `profile`, returns the current one (and the app opens the dialog). Returns {profile, changed}``
  - menu File
- `file.duplicate` — Duplicate file
  - params: `{}`
  - not undoable, menu File
- `file.export` — Export
  - params: ``{ids? (default selection, else the page), format? (png|jpg|svg|pdf|webp|xml (an Android Vector Drawable, with `warnings` for what it changed or left out), or fig: the whole file as .fig, experimental, with `warnings` for what was left out; other apps may not open every file; or penpot: the whole file as a Penpot 2.x archive, with warnings for unsupported content), scale? (default 1) | size? (2x|512w|512h or {by: scale|width|height, value}: a scale, or a width or height in pixels), path? (else returns base64 `data`), bleed? (PDF: points, or with a unit: "3mm", "0.125in", "9pt"), cropMarks?, bleedMarks?, cmyk? (PDF print options), contentsOnly? (default true; false also draws the layers that show in their area), includeBoundingBox? (true: only the layers' own boxes, cutting off shadows and outside strokes), svgOutlineText? (default true), svgSimplifyStroke? (default true), svgIdAttribute? (SVG ids, XML android:name), vdCompat? (XML: bestEffort (default: approximate with a warning)|exact (leave out what can't be exact, with a warning)|ignore (no warnings)), colorProfile? (PNG, JPG and WebP: sameAsFile (default: the document's profile)|srgb|displayP3; colors convert, out-of-gamut ones clip; SVG, XML and RGB PDF output are always sRGB; PDF with cmyk is DeviceCMYK), quality? (JPG: 1-100, default 90)}``
  - shortcut Shift+Cmd+E, not undoable, menu File
- `file.exportAssets` — Export assets
  - params: `{ids? (default the selection, else the page), dir? (write them there; without it they are only listed)}  the images and vectors in and under the layers as files named by their content: images as the file's original bytes, vectors as SVG, layers with export settings by those settings. A file already there isn't written again  → {assets: [{file, hash, source: original|vector|rendered, format, bytes, width?, height?, layers, adjustments?, path?}], skipped: [{id, name, why}], dir?, written?, reused?, truncated?}`
  - not undoable
- `file.exportFramesPdf` — Export frames to PDF
  - params: ``{path?, page? (page id, default the current page), bleed? (PDF: points, or with a unit: "3mm", "0.125in", "9pt"), cropMarks?, bleedMarks?, cmyk? (PDF print options)}  every top-level frame in reading order, one PDF page each; returns base64 `data` without a path``
  - not undoable, menu File
- `file.exportLayers` — Export layers
  - params: ``{ids? (default the selection, else every layer on the page with export settings), assets? (true: the Inspect tab's assets in and under them instead: layers with export settings, icons as SVG, images as PNG), dir? (folder to write into; else each file comes back as base64 `data`), zip? (no dir: the files come back together as one base64 zip `data` instead), bleed? (PDF: points, or with a unit: "3mm", "0.125in", "9pt"), cropMarks?, bleedMarks?, cmyk? (PDF print options): for every PDF instead of each setting's own, vdCompat? (bestEffort|exact|ignore: for every XML instead of each setting's own), colorProfile? (sameAsFile|srgb|displayP3: for every PNG, JPG and WebP instead of each setting's own), layout? (flat (default): each layer's own export settings | flutter: PNGs at 1x, 2x and 3x as `name.png`, `2.0x/name.png`, `3.0x/name.png` | ios: an image set per layer, `name.imageset/` with `name.png`, `name@2x.png`, `name@3x.png` and its `Contents.json` | android: `drawable-mdpi|hdpi|xhdpi|xxhdpi|xxxhdpi/name.png` at 1x, 1.5x, 2x, 3x and 4x; names in lower snake case starting with a letter, repeats get `_2`; settings not needed, not with `assets`)}  every layer once per export setting, named `<layer><suffix>.<format>` ("@2x" when a scaled export has no suffix; repeats get " 2"; slashes in a layer name make folders). Returns {files: [{name, id, bytes, path | data, warnings (XML only)}], skipped (layers without settings), data? (zip)}``
  - not undoable
- `file.exportPrototypeHtml` — Export prototype as HTML
  - params: ``{path?, page? (page id, default the current page)}  one self-contained HTML file that plays the page's prototype in any browser, offline: every visible top-level frame as an image (starting at the first flow, else the first frame), click interactions that navigate, go back or open a web link as links; returns {frames, warnings (what was left out: other triggers, overlays, scrolling, variables, transitions)} and base64 `data` without a path``
  - not undoable, menu File
- `file.exportSvg` — Export selection as SVG
  - params: `{ids?, path?, scale? | size?, contentsOnly?, includeBoundingBox?, svgOutlineText?, svgIdAttribute?, svgSimplifyStroke? (file.export's SVG options)}`
  - not undoable, menu File
- `file.fontReport` — Inspect document fonts
  - params: `{}  list fonts used by text layers, which families are available, and sample layers; does not substitute or change the original family names`
  - not undoable
- `file.import` — Import
  - params: ``{path | data (base64) + name, higherFigLimits? (.fig: allow more memory for this import), x?, y?, center? (SVG: centre it on x, y), variables? (REST: the local variables JSON as an object, JSON text or a path)}  SVG becomes an editable frame (shapes, text, gradients, masks, effects; with `warnings` for what it left out), images become image layers, .figcraft, .penpot, REST API file JSON, .fig, .sketch and .xd pages are appended with their variables and flows (REST, .fig, .penpot, .sketch and .xd: with `warnings`; those return `summary` {name, pages, layers, images} of the file read)``
  - shortcut Shift+Cmd+I, menu File
- `file.markSaved` — Mark saved
  - params: ``{}  clears the unsaved changes of the active tab's file and its branch tabs: run it once the file from `file.saveAs {data: true}` was delivered (a refused download keeps them)``
  - not undoable
- `file.moveTab` — Move tab
  - params: `{from, to} (indices among open documents)`
  - not undoable
- `file.new` — New design file
  - params: `{name?}`
  - shortcut Cmd+N, not undoable, menu File
- `file.newBoard` — New board
  - params: `{name?}  a board: sticky notes, shapes with text, connectors, marker and stamps on a light page`
  - not undoable, menu File
- `file.newFromTemplate` — New from template
  - params: ``{template (an id from `template.list`), name? (the document's name; default the template's)}  opens a new, unsaved document built from the template → {index, template}; without `template`, returns {templates} (and the app shows them to pick from)``
  - not undoable, menu File
- `file.open` — Open
  - params: ``{path | data (base64) + name (tells the format; opens as a new unsaved document), variables? (REST: the local variables JSON as an object, JSON text or a path; default `<name>.variables.json` or `variables.json` next to the file), higherFigLimits? (.fig: allow more memory for this open), reload? (a file already open: read it again into its tab, which must have no unsaved changes)} (.figcraft, .json: FigCraft or REST API file JSON, .fig (best effort), .penpot, .sketch (Sketch 48 or newer, best effort), .xd (Adobe XD, best effort), .svg, .png, .jpg …); REST, .fig, .penpot, .sketch and .xd imports return `warnings`; a file opened anew returns `summary` {name, pages, layers, images} (one that was already open returns its `index`, with `stale: true` when the file changed on disk since the tab read or saved it, or `reloaded: true` after `reload`)``
  - shortcut Cmd+O, not undoable, menu File
- `file.openRecent` — Open recent
  - params: ``{path? | index? (into the list), higherFigLimits? (.fig: allow more memory for this open), clear? (forget them all), remove? (a path: forget that one)}  opens a recent file; a file that no longer exists is dropped from the list. Returns the list, newest first: {files: [{path, name, exists}]} (opening returns what `file.open` does)``
  - not undoable, menu File
- `file.placeImage` — Place image
  - params: `{path | data, x?, y?, width?, height?, parent?, name?, target?, mode? (as image.place)}`
  - shortcut Shift+Cmd+K, menu File
- `file.recover` — Recover file
  - params: `{path | data (base64: the copy's bytes, as the browser keeps them)}  open a recovery copy (written while the app runs, read back after a crash) as a document with unsaved changes and no path: saving asks where → {index}`
  - not undoable
- `file.refresh` — Refresh saved files
  - params: `{automatic? (false: retry immediately; true: failed replacements wait 30 seconds)}  reload externally changed native files with no local edits, previews, branch tabs or live session; keeps tab identity and view; returns {refreshed: [document uid], errors: [message]}`
  - not undoable
- `file.rename` — Rename file
  - params: `{name}`
  - menu File
- `file.revert` — Revert to saved
  - params: `{}  leave the live session first, if any`
  - not undoable, menu File
- `file.save` — Save
  - params: ``{path?, overwrite? (replace what another app wrote to the file since it was opened or saved: without it that save is refused)} (programmatic saves need a path the first time); a .fig path writes an experimental export copy of the shown document with `warnings`, keeping the native path, unsaved changes and version preview``
  - shortcut Cmd+S, not undoable, menu File
- `file.saveAs` — Save as
  - params: ``{path | data: true (no path: returns the file as base64 `data` with its `name`, for a download)} (no extension adds .figcraft); a .fig path writes an experimental export copy of the shown document with `warnings`, keeping the native path, unsaved changes and version preview``
  - shortcut Shift+Cmd+S, not undoable, menu File
- `file.saveVersion` — Save to version history
  - params: `{name?, description?}  snapshot the document into the file's version history (on a branch tab: the branch's own history; kept when the file is saved); returns the version`
  - shortcut Alt+Cmd+S, not undoable, menu File
- `file.versionHistory` — Show version history
  - params: `` {}  opens the panel; returns the versions like `version.list` ``
  - not undoable, menu File

### collab (23)

- `collab.cursor` — Show cursor at
  - params: `{x?, y? (page coordinates on the current page; omit both to hide)} → {cursor} (agents; in the app the pointer drives it): your pointer in the open file's session (null when the file isn't in one)`
  - not undoable
- `collab.cursorChat` — Cursor chat
  - params: `{text? (shown next to your cursor for everyone, at most 100 characters; empty closes it; omit to open the chat box in the app)} → {chat} (or {open}); others see it fade after 5 s without changes`
  - shortcut /, not undoable
- `collab.diff` — Show sync changes
  - params: `{against? (undo: the last undoable action, the default | saved: since the last save)} → the changes a live session would send, their count and binary size`
  - not undoable
- `collab.files` — Your online files
  - params: ``{refresh? (true: ask each server once what became of its files, and the server in Preferences for its team list; default false: no network)} → {files: [{server, host, file (its id), name, created, opened (seconds since 1970), shared (others get in with a code now), code, viewCode, commentCode (the join codes, while shared; commentCode null from a server older than comment links), state: unknown | online | gone (the server no longer has it: removed or expired), expires, session, document (the session and open document it is in now, or null), hasOwnerToken: true}], problems: [{server, host, state: offline | unsupported (a server older than this request), reason}], max, team: {server, host, state: listed | none (the server keeps no team list) | offline, reason, web (where its browser build is, or null), files: [{file, name, updated, people, access, link (figcraft://join?server=…&file=…&team=1: joins it, no secret in it), webLink (the same in the browser build, or null)}]} or null (not asked yet)}: the files you published or shared without a server key, most recently opened first, as recorded on this computer with the preferences, and the files shared now on the server in Preferences when its operator keeps a team list (everyone who reaches it may open them; `collab.join {link}` does). Owner tokens and your own links are never in the result``
  - not undoable
- `collab.follow` — Follow
  - params: `{client? (a peer's id; omit to stop following)} → {follow}`
  - not undoable
- `collab.forgetFile` — Forget online file
  - params: ``{file, server?} → {forgotten, file, server, onServer}: drops the file from the list on this computer only. The file stays on its server until it expires, and without its owner token it can't be managed from here again (`collab.manageFile {action: "remove"}` takes it off the server instead)``
  - not undoable
- `collab.host` — Start live session
  - params: `{port? (default 47900, else any free port), bind?: "local" (this machine, default) | "lan" (the local network) | an IP address} → the open file's session: {session, link, url (invites: they carry the secret token), address, …}; sessions are per file, so other files' sessions go on (a session this file was in ends)`
  - not undoable
- `collab.join` — Join live session
  - params: ``{code | link (a join code: K7M-2QX-9TD from a server, asked at the server in Preferences; a longer one for the local network; spaces, dashes and case don't matter, O reads as 0 and I or L as 1; or an invite link: figcraft://join?host=…&file=…&token=…, figcraft://join?server=ws(s)://…&file=…&token=… or ws(s)://host:port/?file=…&token=…, from a session an app hosts or a server's share link; either key takes either)} → the new session: {session, status: "connecting", …}; its file opens in a tab of its own (other files' sessions go on) and `collab.peers` tells when it's live (`sessions` lists it until then, and if it fails)``
  - not undoable, menu File
- `collab.leave` — Leave live session
  - params: ``{session? (a session's id from `collab.peers`'s `sessions`, e.g. a join still on its way; default: the open file's session)} → {ended}: the synced file stays open as a local copy (also how a tab stops showing a session that couldn't go on)``
  - not undoable
- `collab.manageFile` — Manage published file
  - params: ``{file (its id), server?, owner? (the server's address and the owner token you got when you published the file without the key; each defaults to what is recorded for one of your online files, see `collab.files`), key? (instead of `owner`: the server's key, also taken from ?key=… in `server`; manages any file on that server, such as one published with the key), action: links | createLink | revoke | share (others get new links and join codes) | unshare (the links and codes others got are revoked; the file stays yours on the server) | rename | remove (the file is deleted from the server and leaves your online files), access? (createLink: view (default) | comment | edit), label? (createLink), link? (revoke: a link's id), name? (rename)} → {links: [{id, access, label, created}]} | {id, access, link (a new share link, shown once)} | {shared, code, viewCode, commentCode, editLink, viewLink, commentLink} | {done}``
  - not undoable
- `collab.openFile` — Open online file
  - params: ``{file (its id, from `collab.files`), server? (when files on several servers have that id)} → {session, status: "connecting", document, alreadyOpen, file, server, name}: joins the file as its owner in a tab of its own (`collab.peers` tells when it's live; `collab.share` and `collab.stop` there start and stop its sharing); a file that is open already comes to the front instead (alreadyOpen: true)``
  - not undoable
- `collab.peers` — People in this file
  - params: ``{} → the open file's session (each open file has its own or none): {available, canHost (false in the browser: it can only join), session (its id; null: this file isn't in a session), status: off|connecting|live|reconnecting|failed, reason?, role, me, name, color, fileName, pages, link, url, address, network, access: edit|view|comment (view: a view link or code, a server's or a local network share's, edits are refused; comment: a server's comment link, edits other than to comment threads are refused), readOnly (the open file can't be edited now: view only, comment only, or being published), published (a file you published: {server, file, name, edit, view}), code (the join code to give others, when the file was shared with `collab.share`; null otherwise or while it is on its way), share ({via: online|local, access, shared (false: a file of yours on a server that nobody else gets into now), editCode, viewCode, commentCode, editLink, viewLink, commentLink (what others join with; null when not shared)} or null), follow, syncing, upload (where your changes stand on their way to the server: {stage: preparing} getting a file ready to publish, {stage: uploading, sent, total} bytes written to the connection (the browser can't measure them and says waiting), {stage: waiting, changes} sent and not yet confirmed by the server, {stage: saved} the server confirmed everything, {stage: retrying, attempt, changes} the connection dropped, {stage: failed, reason}; null: nothing of yours goes to a server: no session, one this app hosts, or view only), confirmedAt (when the server last confirmed everything you did, seconds since 1970; null: not yet), document (index of the synced open document), editing (the text layer you type in: {node, layer, caret, selection}), peers: [{id, name, color, editing (theirs, same shape, or null), presence: {cursor: [page, x, y], selection, viewport: [page, x, y, w, h], editing_text}}], sessions: [{session, document (index of its open document; null for a join on its way), status, reason, role, fileName, link, peers (how many others), upload}] (every session of the app)}``
  - not undoable
- `collab.publish` — Publish to server
  - params: ``{server: ws://host:port/?key=… or wss://host/path/?key=… (the server's address with its key; `figcraft-server key` prints it; without a key on a server open to the public), key? (when the address has none), name? (default: the file's name)} → status "connecting": the open file is uploaded as a new file and this tab syncs through the server; `collab.peers` then has `published: {server, file, name, edit, view, owner (published without a key: the owner token, shown once), expires (seconds since 1970, or null)}` and `hosting` (the server's operator, terms and idle expiry)``
  - not undoable, menu File
- `collab.reconnect` — Reconnect live session
  - params: ``{} → {status}: for the open file's session when it is disconnected: a reconnect that is waiting tries now, and a session that couldn't go on (`failed`, the file open in its tab) is joined again there, what you changed since going on top (your whole version opening beside it when some of it can't). Refused when nothing was lost``
  - not undoable
- `collab.recoverFile` — Recover online file
  - params: `{path (a recovery copy of one of your online files), file, server?, session, client, seq, secret? (who the app was in the file when the copy was written, and the server's last change it had: from the note beside the copy)} → {session, status: "connecting"}: joins the file again as its owner and keeps the copy until the file arrives. Then: the server has everything in the copy → nothing more; the copy has changes of yours the server never confirmed and nothing else changed there → they are applied on top as one edit ("Recovered changes", synced to everyone); anything else changed meanwhile → the copy opens beside the file as “<name> (recovered copy)”; the file can't be joined → the copy opens as an unsaved document. The session's message says which`
  - not undoable
- `collab.registerLinks` — Open invite links in FigCraft
  - params: `{on? (default: switch)} → {on, registered}: make this app the opener of figcraft:// invite links (or stop); also the Preferences checkbox`
  - not undoable
- `collab.removePerson` — Remove from session
  - params: `{client (a peer's id)} → {removed, name}: they are disconnected (they keep their copy) and can't join again from their address while the session runs; only the person hosting, or the owner of a file on a server, can do it`
  - not undoable
- `collab.report` — Report file to server operator
  - params: `{reason (a few words, at most 500 characters)} → {sent}: the file you joined on a server is reported to its operator; the session's message says when the server kept it (servers older than this app don't take reports)`
  - not undoable
- `collab.serverFiles` — Files on server
  - params: ``{server: ws://host:port/ or wss://host/path/, key? (the server's key, when the address has none; `figcraft-server key` prints it)} → {files: [{file (its id, for collab.manageFile with the same server and key), name, created, updated (seconds since 1970), people (in it now), bytes}]}: every file the server keeps, those published with its key included``
  - not undoable
- `collab.serverInfo` — Server info
  - params: `{server: ws://host:port/ or wss://host/path/} → {open (anyone may publish without the key), operator, terms (a web address), idleDays (files published without the key are deleted after this many days unopened; null: kept), maxFileMb, expires}`
  - not undoable
- `collab.share` — Share with a join code
  - params: ``{via?: "online" (default: the open file is kept on the server in Preferences, `pref.publishServer`, and the server hands out the codes) | "local" (this app hosts it for people on the same network; no server), access?: "edit" (default) | "comment" (online only: view and comment, not edit) | "view" (look only: their edits are refused): which code `code` is, server? (online: another server's address, with ?key=… when it needs its key), key? (online: the server's key, when the address has none; Stop sharing and sharing again in this session use it too, since such a file has no owner token), name? (online: the file's name there), port?, bind?: "lan" (default) | "local" (this machine only) | an IP address (local)} → the open file's session as `collab.peers` gives it: `code` is what others type to join (`collab.join {code}`, the Join field), `link` the invite link to give with it and `url` its WebSocket URL (local: the ones that go with `code`, so a view-only code's link and URL let people look only; online: your own link to the file, which edits: `share` has the link that goes with each code). Local: at once, the code carries the host's IPv4 address, port and secret (K7M2Q-…, 20 symbols), and `share` is {via, access, shared, editCode, viewCode, editLink, viewLink}: the edit and view-only ways in, each with its own secret (commentCode and commentLink null). Online: status "connecting" first; once live `code` is the server's (K7M-2QX-9TD) and `share` is {via, access, shared, editCode, viewCode, commentCode, editLink, viewLink, commentLink}: links made for others (commentCode and commentLink null from a server older than comment links) (the file's own links in `published` stay yours); `code` stays null when the server is older than join codes (give `share.editLink` / `share.viewLink` instead). Called again while shared: only switches which code `code` is (`access`). Called after `collab.stop` on a file that is still on the server: new links and codes for that same file (nothing is published twice). `collab.stop` stops sharing``
  - not undoable
- `collab.spotlight` — Spotlight me
  - params: `{on? (default: toggle)} → {spotlighting}: everyone in the session follows your view and page until they move theirs`
  - not undoable
- `collab.stop` — Stop live session
  - params: ``{} → {ended}: the open file's session ends (a session this app hosts stops for everyone; a joined one is left). A file shared online with `collab.share` is different: its sharing stops → {ended: false, shared: false}: the links and codes others got are revoked on the server, whoever joined with them is disconnected at once (they keep their copy), and you stay in the file, which stays on the server, open only to you (`collab.share` shares it again with new codes; `collab.leave` leaves it there; `collab.manageFile {action: "remove"}` with its owner token takes it off the server)``
  - not undoable

### pref (23)

- `pref.agents` — Agent settings
  - params: `{controlPort?: 0-65535 (0: any free port), readRoot?: folder agents open files from (empty: the agent folder), writeRoot?: folder agents save to (empty: the agent folder), whenAppClosed?: launch|headless|error, allowedServers?: [ws://host:port/ or wss://host/path/ (no query or key; empty: agents reach no server)]} → the agent settings: what agents the ArtCraft Launcher's switch lets into the open window may do; only the person changes them, never a request confined to automation roots (an agent's)`
  - not undoable
- `pref.autoSave` — Save files automatically
  - params: `{on?}`
  - not undoable
- `pref.highlightHover` — Highlight layers on hover
  - params: `{on?}`
  - not undoable, menu Preferences
- `pref.invertZoom` — Invert zoom direction
  - params: `{on?}  reverses wheel zoom: Cmd/Ctrl+wheel, and a plain mouse wheel with Scroll wheel zoom on, zoom out where they would zoom in (a trackpad pinch and panning are unchanged) → {on}`
  - not undoable
- `pref.keepTool` — Keep tool selected after use
  - params: `{on?}`
  - not undoable, menu Preferences
- `pref.language` — Interface language
  - params: `{language: system|en|bs|cs|ru|es|es-419|fr|de|pt-BR|ja|ka|ko|vi|zh-Hans|zh-Hant|…; else English}`
  - not undoable
- `pref.liveDrag` — Redraw layers while dragging
  - params: `{on?}  on (the default), moved layers are drawn where the pointer takes them; off, only their selection outline follows the pointer and the canvas draws them at their new place when the drag ends, so moving in a heavy file stays smooth (Shift+Cmd/Ctrl+D) → {on}`
  - shortcut Shift+Cmd+D, not undoable, menu Preferences
- `pref.nudge` — Nudge amount
  - params: `{small?, big?}`
  - not undoable, menu Preferences
- `pref.numberKeysOpacity` — Use number keys for opacity
  - params: `{on?}`
  - not undoable, menu Preferences
- `pref.publishServer` — Server for online sharing
  - params: `{url?: ws://host:port/ or wss://host/path/ (no key; empty: online sharing off; omit: back to the built-in server)} → {url, default (the built-in server)}: where Share ▸ Online keeps files and where join codes are asked`
  - not undoable
- `pref.reduceMotion` — Reduce motion
  - params: `{on?}`
  - not undoable
- `pref.renameDuplicates` — Rename duplicated layers
  - params: `{on?}`
  - not undoable, menu Preferences
- `pref.scrollWheelZoom` — Scroll wheel zoom
  - params: `{on?}  a mouse wheel zooms the canvas about the pointer and Cmd/Ctrl+wheel scrolls it (Shift+wheel still scrolls sideways; trackpads are unchanged) → {on}`
  - not undoable
- `pref.shortcut` — Change a shortcut
  - params: `{id (a command id), keys? (["Shift+Cmd+L"]: the command's keys from now on, in the keymap's notation where Cmd is Ctrl on Windows and Linux; []: none), reset? (true: back to its default keys), replace? (true: a key another command has is taken from it; without it such a key is refused and the error names the command)} → {id, keys, shown (as this platform writes them), default, custom}: kept in the preferences; menus, tooltips and the canvas use the new keys at once. Neither keys nor reset: just read them`
  - not undoable
- `pref.shortcutsReset` — Reset all shortcuts
  - params: `{}  every command back to its default keys → {reset (how many had their own)}`
  - not undoable
- `pref.showDimensions` — Show dimensions on objects
  - params: `{on?}`
  - not undoable, menu Preferences
- `pref.startOnHome` — Start on the Home screen
  - params: `{on?}`
  - not undoable
- `pref.uiScale` — Interface size
  - params: `{scale? (a size from 0.75 to 3 relative to the system's display scale: 1 is the system's own size, so 1.25 is 125 %, not 125; outside the range it stops at the nearest end; "auto" is 1; omit: just read it)} → {scale}: how large the whole interface is drawn; the canvas zoom is separate`
  - not undoable
- `pref.uiScaleDown` — Smaller interface
  - params: `{}  the next of the Preferences sizes below the current one; at the smallest it stays → {scale}`
  - shortcut Alt+Shift+Cmd+-, not undoable
- `pref.uiScaleReset` — Default interface size
  - params: `{}  back to the system's own size (1) → {scale}`
  - shortcut Alt+Shift+Cmd+0, not undoable
- `pref.uiScaleUp` — Larger interface
  - params: `{}  the next of the Preferences sizes above the current one; at the largest it stays → {scale}`
  - shortcut Alt+Shift+Cmd+=, not undoable
- `pref.userName` — Your name
  - params: `{name (blank: the default: "You" on comments, "Guest N" in live sessions)} → {name}: what your comments are signed with and others see you as in live sessions; the live sessions you're in show the new name at once (blank keeps the name they gave you until you join again)`
  - not undoable
- `pref.wheelStepsFields` — Scroll wheel changes number fields
  - params: `{on?}  the scroll wheel over the number field that has the keyboard steps its value as the arrow keys do (up adds; Shift: the big step); off by default, when the wheel only scrolls the panels → {on}`
  - not undoable

### component (22)

- `component.addProperty` — Add component property
  - params: `{id? (component, set, or a layer inside a component: it gets bound), name, type: boolean|text|instanceSwap|variant|slot, default? (boolean: the bound layer's visibility in the main; without it, the layer's current visibility), layer? (node bound to it; a frame for slots), preferred? (instance swap and slot properties: component or set ids offered first)}`
- `component.addVariant` — Add variant
  - params: ``{id? (component set, variant, or a main component not in a set yet: it becomes a set of itself and the new variant), property?, value?, beside?}  (duplicates the variant; `property`=`value` names the new one; `beside`: true puts the copy next to the variant, named after its first value with " copy")``
- `component.bindProperty` — Bind layer to property
  - params: `{layer?, property (null/"" unbinds), field?: visible|characters|mainComponent|slot}`
- `component.combineVariants` — Combine as variants
  - params: ``{ids? (main components; none already a variant, a library copy or inside an instance)}  (wraps them in a new component set; names without `=` become "Property 1=Default", "Property 1=VariantN")``
  - menu Object
- `component.create` — Create component
  - params: `{ids?}  (one frame/group becomes a component; several layers are wrapped in one)`
  - shortcut Alt+Cmd+K, menu Object
- `component.createMultiple` — Create multiple components
  - params: `{ids?}`
  - menu Object
- `component.createSet` — Create component set
  - params: `{ids? (layers, not components, sets or instances)}  (each becomes a component, wrapped in place in a component set: variants "Property 1=<name>" left to right, 20 px around)`
- `component.deleteProperty` — Delete component property
  - params: `{id? (component or set), name}`
- `component.detach` — Detach instance
  - params: `{ids?}`
  - shortcut Alt+Cmd+B, menu Object
- `component.editProperty` — Edit component property
  - params: `{id? (component or set), name, newName?, default? (variant properties: that variant takes the top-left place; boolean: the main's bound layers show or hide to match), value? + newValue? (rename a variant value), index? (variant properties: move to this place; the variants' names follow), preferred? (instance swap and slot properties: component or set ids offered first)}`
- `component.exposeInstance` — Expose nested instance
  - params: `{id? (an instance inside a main component), exposed? (default true)} — its properties then show on the main's instances`
- `component.goToMain` — Go to main component
  - params: ``{id?}  selects the instance's main component; a library component's main is in its library file, which opens in a tab (or comes to the front) with the main selected. Returns {id} (the main in the file now shown), and `index` (the tab) when it went to a library file``
  - shortcut Ctrl+Alt+Shift+K, not undoable, menu Object
- `component.hideWhenPublishing` — Hide when publishing
  - params: ``{ids? (components, sets or layers in them; default the selection), on? (default: toggle, hiding unless all are hidden)}  keeps them out of the library this file publishes, the way a name starting with `.` or `_` does: hiding puts a `.` before the name, showing takes the leading `.` and `_` away → {ids, hidden}``
  - menu Libraries
- `component.list` — List components
  - params: `{} → [{id, name, type, page, instances, folder (the Assets panel's folders: page, frames, slash names), label, library?}]`
  - not undoable
- `component.makeSlot` — Make slot
  - params: `{id? (a frame inside a main component), name? (the slot property's name; the frame's by default), preferred? [component or set ids]}  (its instances take any content there)`
- `component.playground` — Component playground
  - params: `{id? (an instance, a component or a component set; default the selection), properties? {name: value} (variant, boolean, text and instance-swap properties, as instance.setProperties takes them), language? css|html|react|leptos|vue|swiftui|compose|arkui|flutter|uno (default react), path? (write the preview there as a PNG), scale? (the PNG's, default 2)} → {component, properties: [{name, type, options?, value}], language, code, width, height, path?}  the component with those property values, tried on a copy: its code and its look. Nothing in the document changes`
  - not undoable
- `component.properties` — Component properties
  - params: `{id? (component, set or instance)}`
  - not undoable
- `component.pushChanges` — Push changes to main component
  - params: `{id?}`
  - menu Object
- `component.removeSlot` — Remove slot
  - params: `{id? (a slot frame of a main component)}  (instances lose their own content in it)`
- `component.resetInstance` — Reset all changes
  - params: `{ids?}`
  - menu Object
- `component.resetOverride` — Reset override
  - params: `{id?, group? (fills|strokes|effects|opacity|visible|name|corners|characters|textStyle|padding|gap|alignment|grids|exports|interactions|size|position|modes|component|props|slot; all when omitted)}`
- `component.restoreMain` — Restore main component
  - params: `{id?}  (an instance whose main was deleted becomes the main again, in its place)`
  - menu Object

### proto (22)

- `proto.action.add` — Add prototype action
  - params: ``{id?, index (interaction), path? (where it goes: [n] appends to an interaction with n actions, [i, b, j] inside block b of the conditional i; default: after the last action), action {type: …, as proto.interaction.add; setVariable takes `expression` text, conditional blocks take `expression` or `condition`}} → {path}``
- `proto.action.move` — Reorder prototype action
  - params: `{id?, index, path, to (its new index in the same list)} → {path}`
- `proto.action.remove` — Remove prototype action
  - params: `{id?, index, path}  (an interaction keeps at least one action: remove the interaction instead)`
- `proto.action.set` — Edit prototype action
  - params: `{id?, index, path [action, block, action, …], action {…}}  replaces the action there`
- `proto.closePreview` — Close prototype preview
  - params: `{}`
  - not undoable
- `proto.conditional.addBlock` — Add else if / else
  - params: `{id?, index, path (a conditional action), else? bool (add the else block; default: an else if before it), expression? (text, e.g. "count >= 3") | condition? (expression JSON); default condition: the first variable equal to its value} → {block}`
- `proto.conditional.removeBlock` — Remove if / else if / else
  - params: `{id?, index, path (a conditional action), block}  removing the if when only an else (or nothing) is left removes the whole conditional action → {removedAction}`
- `proto.conditional.setCondition` — Edit condition
  - params: `{id?, index, path (a conditional action), block, expression (text) | condition (expression JSON)}  the condition must give true or false`
- `proto.evaluate` — Evaluate prototype expression
  - params: `{expression (text, e.g. "count + 1", "accent[Dark]", "mode(Theme) == 'Dark'") | expr (expression JSON), id? (the layer it runs on: variables resolve in its modes; default: the document's default modes)} → {value, type, text}  without changing anything`
  - not undoable
- `proto.flow.add` — Add flow starting point
  - params: `{start? (top-level frame id; default selection), name?}`
- `proto.flow.remove` — Remove flow
  - params: `{start}`
- `proto.flow.rename` — Rename flow
  - params: `{start, name?, description?}`
- `proto.interaction.add` — Add interaction
  - params: `{id?, trigger? {type: onClick|onHover|onPress|onDrag|mouseEnter|mouseLeave|mouseDown|mouseUp|afterDelay {ms}|keyPress {key (a key or a combination: Shift+K, Ctrl+Alt+Delete; or a controller button: Gamepad A|B|X|Y|LB|RB|LT|RT|View|Menu|LS|RS|Up|Down|Left|Right|Home)}}, action {type: navigate {preserveScroll?}|back|scrollTo {offset? [x, y] (where the layer ends up from the top-left)}|openOverlay {position?, anchor? screen|triggerInside|triggerOutside (default screen; the trigger ones measure the position preset on the layer that opens the overlay: outside puts top presets above it and bottom presets below it, edges lined up), offset? [x, y] (position manual: the overlay's top-left from the top-left of the layer that opens it; without it, right below that layer), close_on_outside? (default true), background?}|swapOverlay|closeOverlay|openUrl {url, openInNewTab? (default true; false opens it in place of the prototype where the viewer's tab can go there: the web build)}|changeTo|setVariable {variable, value | expression (text, e.g. "count + 1")}|setVariableMode {collection, mode}|conditional {blocks [{condition? | expression? (text, e.g. "count >= 3"), actions}]}, dest?}, actions? [..], dest? (without action: a click-navigate to it), transition? {type: instant|dissolve|smartAnimate|moveIn|moveOut|push|slideIn|slideOut, direction?: left|right|top|bottom}, durationMs? | duration_ms?, easing? linear|easeIn|easeOut|easeInOut|easeInBack|easeOutBack|easeInOutBack|gentle|quick|bouncy|slow|{customBezier {x1, y1, x2, y2}}|{customSpring {mass, stiffness, damping}}, delayMs? | delay_ms? (mouse enter, leave, down and up: how long after the gesture the actions run, up to 600000)} — or {id, dest} for a click-navigate. Returns {index}`
- `proto.interaction.clear` — Remove all interactions
  - params: `{ids?}`
- `proto.interaction.remove` — Remove interaction
  - params: `{id?, index}`
- `proto.interaction.set` — Edit interaction
  - params: `{id?, index, interaction? {..} (replaces it whole), trigger?, action? (first action), actions?, transition?, durationMs? | duration_ms?, easing?, delayMs? | delay_ms?}  patch fields on top of the current interaction (or of interaction)`
- `proto.link` — Copy prototype link
  - params: ``{start? (frame id; default as proto.present)}  → {link, start}: a link to the prototype from that frame (`figcraft://present/<frame id>`); proto.present {link} or pasting it in the file presents from there``
  - not undoable
- `proto.linkNotice` — Notice before leaving for a link
  - params: `{show? (default true; false skips it)}  whether a presented prototype's Open link the viewer clicked (or fired by a key) first says that it leaves the prototype, with Open link and Cancel (a link a delay or hover fired always does); kept with the preferences → {shown}`
  - not undoable
- `proto.present` — Present
  - params: ``{start? (frame id; default: the selected frame, else the first flow, else the first frame), link? (a prototype link, `figcraft://present/<frame id>` as proto.link gives it: starts at its frame)}``
  - shortcut Alt+Cmd+Enter, not undoable
- `proto.presentOptions` — Presentation options
  - params: `{scale? fit|fitWidth|fill|actual, deviceFrame? bool, hotspotHints? bool, inspect? bool, hideUi? bool}  how the presenter sizes the prototype (Fit scales down to fit, Fit width fills the width, Fill covers the window, Actual shows it at 100%), whether it draws the device, whether a click where nothing reacts flashes the hotspots (on by default), whether the Inspect panel shows the properties of the layer under the pointer, and whether the bars are hidden (Hide UI: the prototype alone; Cmd/Ctrl+\ shows them again); kept for later presentations`
  - not undoable
- `proto.preview` — Open prototype preview
  - params: `{start? (frame id; default as proto.present), window? (true: in an OS window of its own, for another screen, where the app can open one; default false)}  a floating preview pane over the canvas that follows edits live`
  - shortcut Shift+Space, not undoable
- `proto.settings` — Prototype settings
  - params: `{device? (a device name, "Custom size" or "None"; any case; another name is refused with the list), background?, rotation? portrait|landscape (or 0|90; phones and tablets turn), color? (one of the device's colours by name), width?, height? (the custom size's screen, 1–10000 points; picks "Custom size"), responsive? bool (frames resize to the screen and their constraints and auto layout respond)} → the page's settings after the call (none given: reads them)`

### variable (22)

- `variable.addMode` — Add mode
  - params: `{collection, name, from? (mode id or name to duplicate; default: the default mode)}`
- `variable.bind` — Bind variable
  - params: ``{ids?, field (fill|stroke (first paint)|fills/<i>/color|strokes/<i>/color|fills/<i>/stops/<j>/color (gradient stops)|effects/<i>/<offsetX|offsetY|radius|startRadius|spread|color|lightAngle|lightIntensity|refraction|depth|dispersion|splay> (glass: `radius` is its frost; intensity, refraction, dispersion and splay in percent)|layoutGrids/<i>/<size|count|gutter|offset>|componentProperties/<name> (instances: boolean/text properties; variant properties take string variables naming a value)|width|height|opacity (percent)|cornerRadius|gap|paddingHorizontal|characters|visible|fontSize…; list indices bottom first), variable (null unbinds)}``
- `variable.create` — Create variable
  - params: `{collection, name, type: color|number|string|boolean, value (default mode) | values {modeName: value}, description?}  a value may also be {alias: variable} (same type); a colour value may also be {alpha: {variable, opacity 0..1}} (that variable's colour with its alpha replaced by the opacity) or {mix: {from, to, t}} (operands {variable: variable} or {literal: colour}; t is 0..1, 0 gives from and 1 to; blended per channel over the stored values, in the document's colour profile, including alpha; converting the profile keeps a mix's ends exact and moves its colours in between slightly), each alone in its object`
- `variable.createCollection` — Create variable collection
  - params: `{name, modes? [names]}`
- `variable.delete` — Delete variable
  - params: `{variable} (bound layers keep their values; variables aliasing it take its values; colour calculations reading it keep the colour they show)`
- `variable.deleteCollection` — Delete collection
  - params: `{collection} (with its variables; bound layers keep their values; variables elsewhere aliasing them take their values and colour calculations reading them keep the colour they show)`
- `variable.duplicate` — Duplicate variable
  - params: `{variable} → {id}`
- `variable.export` — Export variables
  - params: `` {collections? [ids or names; default every collection of this file, not library copies], format? (json (default): the local variables JSON that variable.import reads, colour calculations as the colour they show in each mode with other collections in their default modes | css: custom properties, the default mode on :root and each other mode on [data-<collection>="<mode>"], colour calculations as the colour they show in that mode with other collections in their default modes; numbers in px unless layers or scopes use them as opacity or font weight | tailwind: a Tailwind CSS v4 stylesheet, the default mode as an @theme block named the way inspect.code's tailwind utilities read them: --color-*, --radius-*, --text-*, --spacing-*, --font-*, unique per file; each other mode as in css; colour calculations as the colour they show in that mode, other collections in their default modes) | dart: a Dart file for Flutter, a class of constants per collection and mode (Color, double, String, bool), aliases and colour calculations resolved | uno: a C# file for Uno Platform, a ResourceDictionary class whose Light and Dark theme dictionaries hold the collections of two or more modes (each theme the mode of its name, else the first mode the other theme doesn't take; other modes left out with a warning) and which holds collections of one mode itself (a variable of one that reads a themed variable goes in both themes); colours as SolidColorBrush and corner radii as CornerRadius (other numbers double, strings string, booleans bool); keys are PascalCase variable names unique per file; aliases and colour calculations resolved in each theme; warnings name what was left out or cut | dtcg: design tokens in the DTCG format (2025.10), a group per collection and a token per variable (color, dimension in px or number where layers use it unitless, aliases as {group.token}, colour calculations as the colour they show), strings, booleans and every mode's value under $extensions, which variable.import reads back), mode? (dtcg: the mode whose values are the tokens' $value, by name; collections without it, and every collection by default, in their default mode), path? (write it there)}  → {text, warnings? (dtcg, uno: what was left out)}, or {path, warnings?} when written; the json format adds a top-level `textStyles` array (this file's text styles as style.list returns them, `bound` holding the ids `meta.variables` is keyed by), a FigCraft extension beside the REST-compatible `meta` ``
  - not undoable
- `variable.extendCollection` — Extend collection
  - params: `{collection (id or name of a collection of this file), name? (default "<name> (extended)")}  → {id}: a collection with its modes and variables that follows its edits (an extended collection can be extended again); override their values per mode with variable.set (variable.resetOverride goes back to the inherited value)`
- `variable.import` — Import variables
  - params: ``{variables (the local variables JSON, as variable.export writes it: an object, JSON text or a path to a regular file of at most 256 MiB; `variableCollections` and `variables` under `meta` or at the top level; a top-level `textStyles` array, a FigCraft extension, adds this file's text styles by name with their variable bindings re-pointed; or design tokens in the DTCG format, read when it holds a `$value`: each top-level group a collection, top-level tokens one named Tokens, each token a variable named by its path; color, dimension (px, rem at 16 px), number, fontWeight, duration (ms), fontFamily, strings, booleans and aliases, the modes variable.export lists under $extensions, else this file's collection's default mode; composite tokens are skipped with a warning)}  collections join this file's collection of the same name (values by mode name; new modes and variables are added, a variable of another type is skipped), others are added  → {collections (added), variables (added), updated, styles {added, updated}, warnings (also when it holds no variables, or fewer than its collections list)}``
- `variable.list` — List variables
  - params: `{}`
  - not undoable
- `variable.move` — Move variables
  - params: `{variables [ids or names, one collection], before? (variable of that collection; default: the end)}  the order the Variables window and pickers list them in`
- `variable.moveMode` — Move mode
  - params: `{collection, mode, to (index; 0 = the default mode, layers on Auto follow it)}`
- `variable.removeMode` — Delete mode
  - params: `{collection, mode} (a collection keeps at least one mode)`
- `variable.renameCollection` — Rename collection
  - params: `{collection, name}`
- `variable.renameMode` — Rename mode
  - params: `{collection, mode, name}`
- `variable.resetOverride` — Reset variable override
  - params: `{variable (a variable of an extended collection inherited from the collection it extends), mode? (id or name; every overridden mode when omitted)}  the value follows the inherited one again`
- `variable.set` — Set variable value
  - params: `{variable, mode? (name or id; default first), value | {alias: variable} (same type, no loops) | {alpha} | {mix} (colour variables; shapes as in variable.create; no loops)}`
- `variable.setMode` — Set variable mode
  - params: `{ids? (frames/page), collection, mode (id or name; null: Auto, inherited from the parent)}`
- `variable.sort` — Sort variables
  - params: `{collection, group? ("color/indigo"; default: the whole collection), descending? (Z to A)}  by name, numbers by value (50 before 100)`
- `variable.sortCollections` — Sort collections
  - params: `{descending? (Z to A)}  this file's collections by name, numbers by value; their variables keep their order`
- `variable.update` — Edit variable
  - params: `{variable, name?, description?, scopes? ([scope ids]; null or ["ALL_SCOPES"] = every supported property, [] = hidden from pickers), hiddenFromPublishing? (left out when the file is published as a library), codeSyntax? {WEB?, iOS?, ANDROID?: name code uses ("" clears)}}`

### select (21)

- `select.add` — Add to selection
  - params: `{ids}`
  - not undoable
- `select.all` — Select all
  - params: `{}`
  - shortcut Cmd+A, not undoable, menu Edit
- `select.area` — Select area
  - params: `{x, y, width, height (page units; a marquee from x, y), add? (toggle like a Shift marquee), deep? (nested layers, like Cmd/Ctrl)} → {selection}; with no box: draw one from the keyboard in the app (arrows move it, Cmd/Ctrl+arrows or Shift+arrows size it, Enter selects, Escape cancels)`
  - shortcut Ctrl+Space, not undoable
- `select.byName` — Select layers by name
  - params: `{query, page? (default current; "all" for every page)}`
  - not undoable
- `select.children` — Select children
  - params: `{}`
  - shortcut Enter, not undoable, menu Object/Select layer
- `select.inverse` — Select inverse
  - params: `{}`
  - shortcut Shift+Cmd+A, not undoable, menu Edit
- `select.layersAt` — Layers at a point
  - params: `{x, y (page coordinates)} → {layers: [{id, name, type, depth, locked}]} (every layer under the point, locked ones too, front-most first; locked is true when the layer or an ancestor is locked; what the context menu's Select layer lists)`
  - not undoable
- `select.matching` — Select matching layers
  - params: `{}`
  - shortcut Alt+Cmd+A, not undoable, menu Edit
- `select.next` — Select next sibling
  - params: `{}`
  - shortcut Tab, not undoable, menu Object/Select layer
- `select.none` — Select none
  - params: `{}`
  - shortcut Escape, not undoable, menu Edit
- `select.parent` — Select parent
  - params: `{}`
  - shortcut Shift+Enter, not undoable, menu Object/Select layer
- `select.previous` — Select previous sibling
  - params: `{}`
  - shortcut Shift+Tab, not undoable, menu Object/Select layer
- `select.remove` — Remove from selection
  - params: `{ids}`
  - not undoable
- `select.sameEffect` — Select same effect
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.sameFill` — Select same fill
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.sameFont` — Select same font
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.sameInstance` — Select same instance
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.sameProperties` — Select same properties
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.sameStroke` — Select same stroke
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.sameText` — Select same text properties
  - params: `{}`
  - not undoable, menu Edit/Select all with same
- `select.set` — Select
  - params: `{ids: [..]}  (replace the selection)`
  - not undoable

### library (20)

- `library.acceptUpdates` — Accept library updates
  - params: `{ids? [library ids; all when omitted]}  pulls updated components, styles, variable collections and variables in (instances keep their overrides; bound layers follow)`
- `library.add` — Add library
  - params: `{path (.figcraft file published as a library, or a share link of a file on a server: a view link is enough; or the file's team-list link, figcraft://join?…&team=1, which keeps no token in the document)}`
- `library.aliasVariable` — Alias library variable
  - params: `{library, alias (id or name of a published variable of the same type), variable (a local variable), mode? (default first)}  copies the library variable in (linked, read-only) and makes the local variable's value an alias of it`
- `library.applyStyle` — Apply library style
  - params: `{library, style (id or name of a published style), ids?, target? (fill|stroke)}  copies the style in (linked, read-only) and applies it`
- `library.bindVariable` — Bind library variable
  - params: `{library, variable (id or name of a published variable), field (as variable.bind), ids?}  copies the variable in (linked, read-only) and binds it`
- `library.check` — Check team libraries for updates
  - params: `{library? (an enabled team library: id, name or link; all of this file's when omitted)}  asks their servers for the latest version in the background, and from then on checks them by themselves: opening a file doesn't contact the server of a team library you haven't added or checked → {checking}`
  - not undoable
- `library.extendCollection` — Extend library collection
  - params: `{library, collection (id or name of a published collection), name? (default "<name> (extended)")}  → {id}: a collection of this file with the library collection's modes and variables (they follow its updates); override their values per mode with variable.set (variable.resetOverride goes back to the inherited value) and add variables of its own`
- `library.import` — Import library component
  - params: `{library, component}  → {component (local, read-only main to instantiate with instance.create)}`
- `library.importVariable` — Import library variable
  - params: `{library, variable (id or name of a published variable)}  → {variable (local, read-only linked copy to use with variable.bind, or as an alias in variable.set)}`
- `library.list` — List libraries
  - params: `{assets? (also list each library's components, styles, variable collections and variables, and what this file can publish)}  → enabled libraries (version, updates, errors) and this file's published library`
  - not undoable
- `library.place` — Place library component
  - params: `{library (id, name or path), component (id or name of a published component, set or variant), x?, y? (page point; default the view's centre)}`
- `library.publish` — Publish library
  - params: ``{description?, include? [component/set ids, style ids, variable collection ids or names: exactly these; refused when it leaves out one the last version offered that `exclude` doesn't name], exclude? [same; also what stops being offered]}  publishes this file's components, component sets, styles and variable collections (by default all but names starting with . or _, or what the last publish offered; variables hidden from publishing stay out unless something published uses them) as a new library version; save the file so other files see it``
- `library.publishToServer` — Publish library to server
  - params: `{server? (an edit link of this file on a figcraft-server; omit while this file is in a live session on a server, or give the server's address with its key to keep the file there first), key?, description?, include?, exclude? (as library.publish)}  publishes the library as the next version of the one kept on the server under this file (per-asset versions as library.publish); files that enabled it with a link of the file see the update → {id, version, components, styles, collections, variables, file?, edit?, view? (links when the file was kept there now)}`
  - not undoable
- `library.relink` — Link instances to library
  - params: `{library? (an enabled library: id, name or path; all enabled ones when omitted)}  makes each frame an import left for an instance of a library component (it keeps that component's key) an instance of the library's component with that key, copied in (overrides found by comparing values) → {linked, unlinked (frames still waiting: no enabled library has their component), skipped: [{id, name, error}] (enabled libraries that couldn't be read)}`
- `library.remove` — Remove library
  - params: `{id (library id, name or path)}  (copies still in use stay; unused ones are dropped)`
- `library.setVariableMode` — Set library variable mode
  - params: `{library, collection (id or name of a published collection), mode (id or name), ids? (frames; the page when omitted)}  copies the collection in (linked, read-only) and sets its mode on the frames`
- `library.swap` — Swap library
  - params: ``{from (an enabled library: id, name or path), to (another enabled library)}  re-points every component instance, style and variable copied from `from` to the published one of the same name in `to` (instances keep their overrides) → {components, styles, variables, unmatched: [names still from `from`], dropped: [names of `from`'s copies nothing used (a component imported but not placed, a variable imported but not bound): removed, not moved], removed (nothing of `from` is used any more: it was removed)}``
- `library.swapAt` — Swap instance to library component
  - params: `{library, component (id or name of a published component, set or variant), x, y (page point)}  copies the component in and swaps the instance there to it (as instance.swapAt)`
- `library.updates` — Library updates
  - params: ``{}  → the components, styles, variable collections and variables with a newer published version, and variables new to a library collection this file extends (listed without an `id`: no copy yet)``
  - not undoable
- `library.usage` — Library usage
  - params: ``{library? (an enabled team library: id, name or link; omit for this file's library on its server), days? (the period insertions and detachments are counted over: 1–365, default 30)}  → what files report: {id, name, instances, detached, detachesKnown (false: the server keeps no detaches), days, insertions, detachments, actionsKnown (false: the server keeps no weekly counts), weeks: [{week (its Monday, seconds since 1970 UTC), insertions, detachments}], files: [{name, updated, instances, detached}], components: [{id, name, instances, files, detached, insertions, detachments}]}; `detached` is every instance a file has detached, `insertions` and `detachments` those of the weeks in the period (an insertion is an instance placed, pasted or duplicated)``
  - not undoable

### edit (17)

- `edit.copy` — Copy
  - params: `{ids?}  in vector edit mode with points or segments selected (and no ids): just those, the segments touching a selected point, as a temporary vector on the clipboard (one per edited layer) with the edited layer's look, kept at its place on the page; points that touch no segment have nothing to copy, so Copy with only those is refused (Disabled). Returns {copied, segments}`
  - shortcut Cmd+C, not undoable, menu Edit
- `edit.copyProperties` — Copy properties
  - params: `{id?}`
  - shortcut Alt+Cmd+C, not undoable, menu Edit
- `edit.cut` — Cut
  - params: `{ids?}  in vector edit mode with points or segments selected (and no ids): copies them as Copy does, then removes them as Delete does; the path splits in the same layer and edit mode stays on. Returns {cut (layers), segments}. With only lone points (nothing to copy) it is refused (Disabled) and changes nothing, as Copy is; Delete removes lone points`
  - shortcut Cmd+X, menu Edit
- `edit.delete` — Delete
  - params: `{ids?} → {deleted, hidden, orphaned? (surviving instances that lost their main)}`
  - shortcut Delete, menu Edit
- `edit.duplicate` — Duplicate
  - params: ``{ids?, dx?, dy? (page offset; default: the offset of the last duplicate when ids are its copies, still selected; else top-level frames to the right with a 100 gap, everything else in place), map? (true: also return `map`, each original layer's id, descendants included, → its copy's id), mains? ("copies" default | "instances": main components and component sets inside the copied layers become instances of the originals, a set's of its default variant, and copied instances of them stay linked to the originals)}  a main component's copy is an instance of it (a variant stays a new variant in its set)``
  - shortcut Cmd+D, menu Edit
- `edit.duplicateAsInstances` — Duplicate as instances
  - params: `{ids?, dx?, dy?, map?}  edit.duplicate with mains: "instances"`
  - menu Edit
- `edit.findReplace` — Find and replace
  - params: `{find, replace? (text layers), layerNames? (bool), select? (default true)}`
  - shortcut Cmd+F, menu Edit
- `edit.paste` — Paste
  - params: ``{parent?, x?, y? (page coordinates of the pasted top-left; give both or neither, one alone is refused), mains? ("copies" default | "instances": as edit.duplicate, for layers copied in this file whose mains still exist)}  in vector edit mode (and no parent): the copied vectors' segments and the outlines of shapes, booleans and lines join the edited vector's network (at x/y when given, else in place), their points selected, as one undo step; layers with no outline (text, images, instances, frames, groups) are skipped and named in `skipped` (present only when some were), and when none has an outline the paste is refused (Disabled), as it is past 500,000 segments in one vector. Returns {ids: [] (always empty: no layer is created), edited (the vector's id), vertices (points added), skipped?}, unlike a paste outside edit mode, which returns the new layers' `ids`; a copied main component pastes as an instance of it within its file (cut ones, and pastes into other files, keep the component)``
  - shortcut Cmd+V, menu Edit
- `edit.pasteDesignLayers` — Paste design layers
  - params: ``{html (the clipboard's HTML) | data (base64 of the clipboard's design data, at most 256 MB), fileKey? (the Figma file the copy came from, with `data`; `html` carries it in its metadata; without one only a library key links instances to mains pasted earlier), parent?, x?, y?}  layers copied from another design app (a .fig canvas in the clipboard's HTML), read like a .fig file (best effort, with `warnings`), pasted as edit.paste pastes; `missingImages`: the names of pasted layers whose image the clipboard didn't carry (they show the missing-image placeholder)``
- `edit.pasteOver` — Paste over selection
  - params: `{}`
  - shortcut Shift+Cmd+V, menu Edit
- `edit.pasteProperties` — Paste properties
  - params: `{ids?}`
  - shortcut Alt+Cmd+V, menu Edit
- `edit.pasteReplace` — Paste to replace
  - params: `{ids?, svg? (SVG markup, as from another app: it replaces the layers instead of the copied layers, which stay copied)}`
  - shortcut Shift+Cmd+R, menu Edit
- `edit.pickColor` — Pick color
  - params: `{apply?}`
  - shortcut I, not undoable, menu Edit
- `edit.redo` — Redo
  - params: `{}`
  - shortcut Shift+Cmd+Z, not undoable, menu Edit
- `edit.repeat` — Repeat last command
  - params: `{}`
- `edit.setDefaultProperties` — Set default properties
  - params: `{id?}  the layer's fills, strokes, effects, opacity and corners (a text layer's: also its font) become what new rectangles, ellipses, polygons and stars (or, from a text layer, new text) drawn with the tools take → {for: shapes|text, properties}`
  - not undoable, menu Edit
- `edit.undo` — Undo
  - params: `{}`
  - shortcut Cmd+Z, not undoable, menu Edit

### comment (15)

- `comment.add` — Add comment
  - params: `{x, y, text, page?, author?, anchor? (node id to pin to; true = innermost frame under the point), within? (with anchor true: search only inside this frame on the page, which is the anchor when no child holds the point)}`
- `comment.delete` — Delete comment
  - params: `{id | link, reply? (index: delete one reply; omit to delete the thread), author?}`
- `comment.edit` — Edit comment
  - params: `{id | link, text, reply? (index; omit for the first message), author?}`
- `comment.link` — Copy link to comment
  - params: `{id | link}`
  - not undoable
- `comment.list` — List comments
  - params: ``{page? (default: current; "all" for every page), filter? (all|open|resolved|mine|unread; default all), sort? (date|page; default date), query? (search text), frame? (a top-level frame id), resolved? (false hides resolved ones), author? (whose threads and read state), mentions? (a name, any case: only threads where a message @mentions it, as each message's `mentions` reports)}``
  - not undoable
- `comment.markRead` — Mark comment as read
  - params: `{id? | link? (omit: every thread), read? (default true; false marks it unread), author?}`
  - not undoable
- `comment.move` — Move comment
  - params: `{id | link, x, y, anchor? (default true: pin to the innermost frame under the point; false: to the page; or a node id)}`
- `comment.next` — Next comment
  - params: `{id? (the thread to step from; omitted: the first or last), dir? (1 next, -1 previous; default 1), page?, filter?, sort?, query?, frame?, resolved?, mentions? (the list, as comment.list), author?}  → the thread, as comment.list lists it`
  - not undoable
- `comment.open` — Open comment
  - params: `{id | link, view? (fit: zoom to the thread's frame, default; center: centre the pin; keep), author?}`
  - not undoable
- `comment.people` — People in comments
  - params: `{}  → {people (everyone who wrote or reacted in a comment, and every name a message @mentions), you}`
  - not undoable
- `comment.prompt` — Copy comments for AI
  - params: `{ids? (copy exactly these threads), page? (default "all"), filter? (default open), sort? (date|page; default date), query?, includeResolved?}`
  - not undoable
- `comment.react` — React to comment
  - params: `{id | link, emoji, reply? (index; omit for the first message), on? (default: toggle), author?}`
- `comment.reply` — Reply to comment
  - params: `{id | link, text, author?}`
- `comment.resolve` — Resolve comment
  - params: `{id | link, resolved? (default true)}`
- `comment.zoom` — Zoom to comments
  - params: `{ids (comment ids on the current page)}`
  - not undoable

### image (11)

- `image.adjust` — Adjust image
  - params: `{ids?, target? (fill|stroke, default fill), index? (default every image paint), preset? (vivid|muted|warm|cool|blackAndWhite|fade|reset, or the name of a preset saved in the file), filters? ({exposure, contrast, saturation, temperature, tint, highlights, shadows}: each -1..1, applied over the preset)}  sets the adjustments of the layers' image paints; returns {changed}`
- `image.crop` — Crop image
  - params: `{ids? (one layer), index? (an image fill; default its top visible one), picker? (true: open the fill in the colour picker, whose crop handles show on the canvas, instead of crop mode)} → {id, index}: the image fill switches to Crop, keeping the picture where it was, and the canvas enters crop mode on it`
  - menu Object
- `image.data` — Image data
  - params: ``{image (the key a paint's `image` names) | ids? (one layer), target? (fill|stroke, default fill), index? (default its top image paint)} → {image, format (png|jpg|gif|webp|tiff|bmp), width, height, bytes, data (base64 of the file's original bytes)}  reads an image the document holds, never re-encoded``
  - not undoable
- `image.deletePreset` — Delete image preset
  - params: `{name}`
- `image.editInPhotoCraft` — Edit in PhotoCraft
  - params: ``{ids? (one layer), index? (an image fill; default its top one), path? (where to write the image; default a new file in a folder only this user can reach)} → {path, image, format}: writes the fill's image as its original file and links the file to the fill, so each save of it updates the fill (`image.syncEdits`, which the desktop app runs when it notices the save). The desktop app opens the file in PhotoCraft; figcraft-cli and MCP only write and link it``
  - not undoable, menu Object
- `image.place` — Place image
  - params: `{data (base64) | path, x?, y?, width?, height?, parent?, name? (default Image), target? (an existing layer: the image is added on top of its fills instead of making a layer), mode? (fill|fit|crop|tile)} → {id, image, width, height, imageProfile (its embedded colour profile; null: taken as sRGB)}`
- `image.presets` — Image presets
  - params: `{} → {builtIn: [{id, label, filters}], saved: [{name, filters}]}`
  - not undoable
- `image.replace` — Replace image
  - params: ``{ids?, target? (fill|stroke, default fill), index? (default each layer's top image paint), data (base64) | path}  puts the image in the paint, keeping its fill mode, crop, position and adjustments; a paint at `index` that isn't an image becomes one, filling the layer; returns {image, width, height, changed}``
- `image.savePreset` — Save image preset
  - params: ``{name, filters? (default the adjustments of the first image paint of `ids`/the selection), ids?, target?, index?}  saved in the file; a preset with the same name is replaced``
- `image.syncEdits` — Update edited images
  - params: ``{} → {updated: [{id, path}], errors, busy?}: puts each file linked by `image.editInPhotoCraft` that was saved since into its fill, in one undo step, keeping the fill's mode, crop and adjustments. A missing file keeps its link until it is saved again; a removed fill unlinks it; when another fill shows the image and the layer's fills changed since, so the linked one can't be told apart, the save waits until that fill is linked again (an error says each). One that can't be read yet is read again at its next save. `busy`: a gesture, a text edit or an earlier version is on the canvas, so nothing was read``
- `image.vectorize` — Vectorize
  - params: `{ids?, colors? (1–32, default 8), detail? (0–1, default 0.5: more pixels traced, smaller specks kept, outlines closer to them), keepOriginal? (default false: the layer is replaced; true hides it under the result)} → {ids}: each layer's visible image fills, as they draw in its box, traced into a group of filled vector layers in its place, one per colour, the largest area at the bottom and each reaching under the ones above it; transparent areas get none. Layers without an image fill are refused`
  - menu Object

### plugin (11)

- `plugin.close` — Close plugin panel
  - params: `{id} → {closed}`
  - not undoable
- `plugin.directory.install` — Install plugin from directory
  - params: `{id, version? (default: the latest), confirm: true (required: installing runs the plugin's code), server?, sha256? (the one shown)} downloads, checks the SHA-256 and installs or updates it → {installed, name, version, permissions, sha256, path, source, replaced}`
  - not undoable
- `plugin.directory.list` — Browse plugin directory
  - params: `{server? (ws://host:port/; default: the one browsed last), query?} → {server, plugins: [{id, name, version, description, author, api, access, commands, widget, bytes, sha256, published, versions, installed, update}]}`
  - not undoable
- `plugin.directory.publish` — Publish plugin to directory
  - params: `{path (a plugin folder or its figcraft-plugin.json) | plugin (an installed plugin's id), server (ws://host:port/?key=…)} → {published: entry, server}`
  - not undoable
- `plugin.directory.unpublish` — Unpublish plugin from directory
  - params: `{id, version? (default: every version), server (ws://host:port/?key=…)} → {id, removed: [versions]}`
  - not undoable
- `plugin.event` — Use plugin panel control
  - params: `{id, control, value? (a field's new value)} presses a button or sets a field in the plugin's open panel; the plugin is called back as one undo step → like plugin.run`
  - not undoable
- `plugin.import` — Import plugin from manifest…
  - params: ``{path (figcraft-plugin.json or its folder) | manifest (object or JSON text), wasm (base64), check? (true: only report what it asks for), confirm? (true, or the `permissions.network` shown: required when it asks for network access)} replaces a plugin with the same id``
  - not undoable, menu Plugins/Development
- `plugin.list` — List plugins
  - params: `{} → {plugins: [{id, name, version, main, permissions, commands, path, loaded}], last}`
  - not undoable
- `plugin.remove` — Remove plugin
  - params: `{id}`
  - not undoable
- `plugin.run` — Run plugin
  - params: `{id, command? (default: the first), params? (the command's parameters), fuel? (lower instruction budget)} one undo step → {output, logs, calls, fuel, panel}`
  - not undoable
- `plugin.ui` — Plugin panel
  - params: `{id?} → plugin id's open panel (without id: the one opened last) {plugin, command, title, controls, values}, or null`
  - not undoable

### arrange (10)

- `arrange.back` — Send to back
  - params: `{ids?}`
  - shortcut Shift+Cmd+[, menu Object
- `arrange.backward` — Send backward
  - params: `{ids?}`
  - shortcut Cmd+[, menu Object
- `arrange.forward` — Bring forward
  - params: `{ids?}`
  - shortcut Cmd+], menu Object
- `arrange.front` — Bring to front
  - params: `{ids?}`
  - shortcut Shift+Cmd+], menu Object
- `arrange.packH` — Pack horizontal
  - params: `{ids?}`
  - menu Arrange
- `arrange.packV` — Pack vertical
  - params: `{ids?}`
  - menu Arrange
- `arrange.reorder` — Reorder selection
  - params: `{ids?, source, target, swap?, fromGesture?} (insert at target's visual slot; no hierarchy changes)`
- `arrange.roundToPixels` — Round to pixels
  - params: `{ids?}`
  - menu Arrange
- `arrange.spacing` — Spacing
  - params: `{ids?, horizontal?, vertical?, fromGesture?} (page units; fromGesture uses the interaction snapshot)`
- `arrange.tidy` — Tidy up
  - params: `{ids?, spacing?}`
  - shortcut Ctrl+Alt+Shift+T, menu Arrange

### motion (10)

- `motion.clip` — Add animation
  - params: ``{ids?, kind, mode?, time?} (a clip of `kind` on the selected layers, starting at `time`; returns each layer's clip id)``
- `motion.clipDelete` — Delete animation clip
  - params: `{node, id}`
- `motion.clipUpdate` — Edit animation clip
  - params: `{node, id, clip} (the whole clip, as the editor holds it)`
- `motion.keyframe` — Keyframe
  - params: ``{ids?, property?, time?, value?, all?} (adds a keyframe at `time`: `property`'s value there, `value` when given, or every track the layer already animates with `all`)``
- `motion.keyframeDelete` — Delete keyframe
  - params: `{node, property, time}`
- `motion.keyframeEase` — Ease keyframe
  - params: `{node, property, time, ease} (the easing of the segment that starts at the keyframe)`
- `motion.keyframeMove` — Move keyframe
  - params: ``{node, property, time, to} (the keyframe at `time` goes to `to`, kept between its neighbours; returns the time it landed on)``
- `motion.replace` — Move animation
  - params: `{node, motion} (a layer's whole motion: a timeline drag that slides or stretches it computes the result and sends it here)`
- `motion.timeline` — Motion timeline
  - params: `{page?, duration?, fps?, loop?} (a page's timeline; a page back at the defaults leaves the document)`
- `motion.track` — Show/hide track
  - params: ``{node, property, visible?} (without `visible`, the track flips)``

### style (10)

- `style.apply` — Apply style
  - params: `{ids?, style (id or name), target? (fill|stroke; paint styles), start?, end? (text styles: these chars; while editing text, the selected chars)}`
- `style.bind` — Bind variable in style
  - params: ``{style, field, variable? (id or name; none: unbind)}  bind a variable to a field of the style's value: a paint style's `fills/<i>/color` (or `fill`: its first paint) and `fills/<i>/stops/<j>/color`, an effect style's `effects/<i>/<color|radius|spread|offsetX|offsetY|startRadius>` (glass: `lightAngle|lightIntensity|refraction|depth|dispersion|radius|splay`), a grid style's `layoutGrids/<i>/<size|count|gutter|offset>`, a text style's `fontSize|lineHeight|letterSpacing|fontWeight` (numbers; line height and letter spacing in px, as the reference tool applies them; a weight picks the family's face nearest it and the `wght` axis of a variable font) and `fontFamily|fontStyle` (strings; a weight bound as a number replaces a bound style name and the reverse). Every layer using the style shows the field resolved in its own modes; the style keeps it resolved in the default modes``
- `style.create` — Create style
  - params: `{type: paint|text|effect|grid, name, from? (node id; default first selected), description?, value? (paints/effects/grids/text style JSON)}`
- `style.delete` — Delete style
  - params: `{style}`
- `style.detach` — Detach style
  - params: `{ids?, which: fill|stroke|effect|grid|text, start?, end? (text: these chars; while editing text, the selected chars)}`
- `style.duplicate` — Duplicate style
  - params: `{style} → {id} (right below it, named "<name> copy")`
- `style.list` — List styles
  - params: `{type?}`
  - not undoable
- `style.move` — Move styles
  - params: `{styles [ids], before? (style id; default: the end), folder? ("Brand/Blog"; "" = no folder: the styles are renamed into it)}`
- `style.renameFolder` — Rename style folder
  - params: `{folder ("Brand/Blog"), name ("Brand/News")} (renames the styles in it)`
- `style.update` — Edit style
  - params: `{style, name?, description?, value?, from? (node id: redefine from it)}`

### page (9)

- `page.add` — Add page
  - params: `{name?} (a name starting with a hyphen adds a divider)`
- `page.delete` — Delete page
  - params: `{id?}`
- `page.duplicate` — Duplicate page
  - params: `{id?}`
- `page.list` — List pages
  - params: `{}`
  - not undoable
- `page.move` — Move page
  - params: `{id?, index}`
- `page.rename` — Rename page
  - params: `{id?, name} (an empty page named with a leading hyphen becomes a divider)`
- `page.select` — Go to page
  - params: `{id | index}`
  - not undoable
- `page.setBackground` — Page background
  - params: `{id?, color (a colour, or {$var: colour variable id or name} to bind it; a colour detaches a bound one)}`
- `page.setOpening` — Set as opening page
  - params: `{id?} (the page the file opens on, for everyone who opens or joins it; the current page when none is named)`

### transform (9)

- `transform.move` — Move
  - params: `{ids?, dx, dy}  (page units)`
- `transform.moveTo` — Move to
  - params: `{ids?, x, y} (page coordinates of the selection's top-left)`
- `transform.nudge` — Nudge
  - params: `{dx, dy, big? (use the big nudge amount)} (auto layout children move one place instead: along the flow, between wrapped rows, to the next grid cell, or into the neighbouring nested auto layout frame)`
- `transform.nudgeSize` — Resize by nudge
  - params: `{dw, dh, big?} (grow or shrink the selection by the nudge amount, top-left fixed)`
- `transform.resize` — Resize
  - params: `{ids?, width?, height?, anchor? (tl|t|tr|l|c|r|bl|b|br)}`
- `transform.rotate` — Rotate
  - params: `{ids?, degrees, cx?, cy? (pivot, page coords; default the selection's rotation origin, else its centre)}`
- `transform.rotationOrigin` — Move rotation origin
  - params: `{on? (default: toggles)} — shows the selection's rotation origin to drag (Escape hides it); not saved`
  - shortcut Alt+R, not undoable
- `transform.scale` — Scale
  - params: `{ids?, factor, cx?, cy? (pivot; default top-left)} — scales size, strokes, effects, text (the K tool)`
- `transform.setRotationOrigin` — Set rotation origin
  - params: `{x, y (page coords) | reset: true} — the point the selection turns about (default its centre); kept while the selection lasts, not saved`
  - not undoable

### annotation (8)

- `annotation.add` — Add annotation
  - params: `{id? (default the first selected layer), label? | text? (the note), properties?: [width|height|top|left|rotation|opacity|cornerRadius|direction|gap|padding|alignment|fontFamily|fontStyle|fontSize|lineHeight|letterSpacing|textAlign|fill|stroke|strokeWeight|effects], category? (id or name)} → {id, index}  (a note, pinned properties or both)`
- `annotation.addCategory` — Add annotation category
  - params: `{name, color? (default the first unused colour)} → {id}`
- `annotation.categories` — Annotation categories
  - params: `{} → {categories: [{id, name, color, count (annotations in it, every page)}]}`
  - not undoable
- `annotation.edit` — Edit annotation
  - params: `{id?, index, label? | text?, properties?: [..] (replaces the pinned properties), category? (id or name; null: none)}`
- `annotation.editCategory` — Edit annotation category
  - params: `{id (id or name), name?, color?}  (rename and/or recolour)`
- `annotation.list` — List annotations
  - params: `{ids? | id? (those layers), page? (page id, or "all"; default the current page), category? (id or name, or "none": only those)} → {annotations: [{id, name, index, label, category?: {id, name, color}, properties: [{property, label, value (null when the layer has none), token?, color?}]}]}`
  - not undoable
- `annotation.remove` — Remove annotation
  - params: `{id?, index? (omit: every annotation on the layer)}`
- `annotation.removeCategory` — Delete annotation category
  - params: `{id (id or name)} → {id, uncategorized (how many annotations were in it)}  (its annotations stay, without a category)`

### inspect (8)

- `inspect.assets` — Inspect assets
  - params: `` {ids? (default the selection)} → {assets: [{id, name, kind: export|icon|image, exports}]}  the layers in and under them to hand over as files: those with export settings, icons (small, vector shapes only; SVG) and images (PNG). Export them with `file.exportLayers {assets: true}` ``
  - not undoable
- `inspect.code` — Code for layer
  - params: `{id?, language?: css|html|react|leptos|vue|tailwind|swiftui|compose|arkui|flutter|uno|raw (default css; raw is a component's code connect template as written, other layers HTML; html, react, leptos and vue are the whole layer tree; components take their properties as parameters, instances pass their values; a component connected to code (codeConnect.set) gives its import and snippet instead; tailwind is React with Tailwind CSS v4 utilities for pages: fluid auto layout boxes, instances inlined with their overrides, bound variables as theme utilities), mobile? (tailwind: a mobile frame with the same layer names; the code is mobile first with the desktop layer's classes behind lg:), unit?: px|rem (CSS, HTML, React, Leptos and Vue; default px), rootFontSize? (rem: pixels per rem, default 16)} → {code, language, connected}`
  - not undoable
- `inspect.compare` — Compare with a capture
  - params: `{id? (a frame, component or instance; default the first selected layer, refused when it is anything else), path | data (base64; not both): a capture of the built page, density? (device pixels per CSS pixel; default from the widths), tolerance? (out of 255, default 24)}  the layers that differ, deepest first  → {target, viewport {width, height}, capture {width, height, density, sameSize, cssWidth, cssHeight}, changedPercent, differences: [{id, name, type, kind: position|color|content, percent, expected, actual, offset?, note?}] (at most 100, largest first), total, note, truncated? {maxLayers?, matchedByBox?}}`
  - not undoable
- `inspect.componentCode` — Component code
  - params: `{id? (component, set or instance; default the selection), language?: react|leptos|vue|swiftui|compose|arkui|flutter|uno (default react)} → {component, name, set, properties: [{name, param, type, default, value? (instances)}], definition, usage? (instances; the connected snippet when the component is connected to code), connected: {importPath, name, template, import, code} | null}`
  - not undoable
- `inspect.contrast` — Check color contrast
  - params: `{id, at?: character index (a text range's colour)} → {ratio, color, backdrop, text: normal|large|null (null: not a text layer), needed: {AA, AAA}, passes: {AA, AAA}}  the WCAG 2 contrast of a layer's fill, composited by its alpha and opacity, against the nearest solid colour behind it (a layer or the page); text needs 4.5 (AA) / 7 (AAA), large text 3 / 4.5, other layers 3:1; fails when that can't be told without guessing (a gradient, image or blend mode in the fills or behind the layer); changes nothing`
  - not undoable
- `inspect.designContext` — Design context
  - params: `{ids? | id? (those layers), scope?: selection|page|document (default the selection, or the page with nothing selected), depth? (default 32), maxNodes? (default 2000)}  everything needed to build them, in one read  → {version, document, target {source, ids, layers}, nodes [{id, name, type, explicit, derived?, tokens?, unsupported? [{property, why}], code?, children?, childCount?}], variables, styles, components, fonts, assets, responsive {explicit, versions, rules, truncated?}, missing [{what, why}], truncated?}`
  - not undoable
- `inspect.properties` — Inspect properties
  - params: `{id?, colorFormat?: hex|rgb|css|hsl|hsb (default hex)} → {sections: [{title, rows: [{label, value, color?, token?}]}]}  layout (positions from the frame around the layer), auto layout, typography, fills, strokes and effects, with style and variable names`
  - not undoable
- `inspect.readyForDev` — Ready for dev
  - params: ``{status?: readyForDev|changed|completed|any (default readyForDev; changed: ready for dev and changed since marked), page? (page id; default every page)} → {items: [{id, name, page, status, changed}]}  frames and sections by handoff status (set it with `node.set {devStatus}`)``
  - not undoable

### instance (8)

- `instance.create` — Create instance
  - params: `{component (component or set: its default variant), x?, y?, parent?}`
- `instance.exposed` — Exposed nested instances
  - params: `{id? (instance)} → the nested instance copies whose properties it exposes`
  - not undoable
- `instance.place` — Place instance
  - params: `{component, x, y (page point: the instance is centred there, inside the frame under it; auto layout frames insert by position)}`
- `instance.resetSlot` — Reset slot
  - params: ``{id? (a slot inside an instance, or the instance with `slot`), slot?}  (back to the main's default content)``
- `instance.setProperties` — Set instance properties
  - params: `{ids?, properties {name: value}} (variant properties switch variants)`
- `instance.slotInsert` — Insert into slot
  - params: ``{id? (a slot inside an instance, or the instance with `slot`), slot? (slot property name), component, index? (child index; on top when omitted), replace? (clear the slot first)}``
- `instance.swap` — Swap instance
  - params: `{ids?, component}`
- `instance.swapAt` — Swap instance at point
  - params: `{component (component or set: its default variant), x, y (page point)}  swaps the instance there (preferring one showing the same component set; Alt-drop from the Assets panel); only text layers keep their overrides (by matching names)`

### stroke (8)

- `stroke.add` — Add stroke
  - params: `{ids?, paint? | color? (default black), replace? (true: it replaces every stroke)}`
- `stroke.brush` — Brush
  - params: `{ids?, preset (taper|ink|ribbon|bristle: stretched along the path; dots|stars|confetti|leaves: scattered along it | null: plain), spacing? (× weight), sizeJitter? (0-1), rotationJitter? (0-1), scatter? (0-4 × weight), seed?}  layers without a stroke get a black one`
- `stroke.copy` — Copy stroke
  - params: `{id?, index? (default the top stroke)}  its paint and the stroke's weight, alignment, sides, caps, joins and dashes`
  - not undoable
- `stroke.move` — Move stroke
  - params: `{ids?, from, to} (indices in the stroke list, bottom first)`
- `stroke.paste` — Paste stroke
  - params: `{ids?, index? (replace the stroke there; without: add one)}  the copied stroke's settings come with its paint`
- `stroke.remove` — Remove stroke
  - params: `{ids?, index}`
- `stroke.set` — Set stroke
  - params: `{ids?, index?, paint | color, opacity?, visible?, blend?}`
- `stroke.widthProfile` — Width profile
  - params: `{ids?, preset? (uniform|wedge|taper|eye|rounded|pinch) | points? [[t (0-1 along each subpath), scale (× stroke weight)], ...]} — none = uniform`

### version (8)

- `version.autosave` — Autosave version
  - params: ``{}  save an automatic checkpoint when the document has unsaved changes since the last version (with `pref.autoSave` on: changes made since it was opened); the app does this every 30 minutes; keeps the newest 20 autosaves → {saved, version?}``
  - not undoable
- `version.delete` — Delete version
  - params: `{id | index}`
  - not undoable
- `version.duplicate` — Duplicate version
  - params: `` {id | index}  open the version as a new document; returns its tab `index` ``
  - not undoable
- `version.exitPreview` — Back to current version
  - params: `{}  end a version preview`
  - not undoable
- `version.list` — List versions
  - params: `{}  the version history, oldest first: [{id, index, name, description, time (Unix seconds), auto?, previewing?}]`
  - not undoable
- `version.preview` — View version
  - params: ``{id | index}  show the version on the canvas in place of the document (read-only; `version.restore` keeps it, `version.exitPreview` goes back)``
  - not undoable
- `version.rename` — Rename version
  - params: `{id | index, name, description?}  a titled autosave becomes a named version`
  - not undoable
- `version.restore` — Restore version
  - params: `{id | index}  replace the design with the version (one undo step; the file name and the comments stay; the design as it was is kept in the history first, unless a version of it was just saved or restored)`

### branch (7)

- `branch.archive` — Archive branch
  - params: `{id?}  set the branch aside without merging (it stays in the file and can still be opened) and close its tab`
  - not undoable
- `branch.create` — Create branch
  - params: `{name?}  a copy of the file to work on separately, opened in a new tab; it remembers the file as it is now (its base); in a live session it syncs to peers when the server supports shared branches → {id, name, index (its tab)}`
  - not undoable, menu File
- `branch.list` — List branches
  - params: `{}  the branches of the file shown (or of the file a branch tab belongs to), oldest first → [{id, name, time (Unix seconds), state: active|merged|archived, index? (its open tab)}]`
  - not undoable
- `branch.merge` — Merge branch
  - params: `{id?, resolutions? ({<conflict key>: "branch" | "main"})}  merge the branch into the main file as one undo step (in a live session one edit everyone gets; refused on a view link), then archive it and show the main file; refused while a conflict has no resolution → {merged, changes, conflicts, index}`
  - not undoable
- `branch.open` — Open branch
  - params: `{id}  open the branch in a tab (or switch to its tab) → {index}`
  - not undoable
- `branch.review` — Review branch
  - params: `{id? (default: the branch tab shown)}  what changed on the branch and on the main file since the branch was made or last updated from main, and where they conflict (the same property changed on both sides, or a layer deleted on one side and edited on the other) → {id, name, state, branch: {layers, document, truncated}, main: {…}, conflicts: [{key, id?, name, property, branch, main, deletedBy?}]}`
  - not undoable
- `branch.updateFromMain` — Update from main
  - params: `{id?, resolutions? ({<conflict key>: "branch" | "main"})}  bring the main file's changes since the branch was made into the branch (a version in its history); refused while a conflict has no resolution. Not undoable (the branch tab's undo history starts over) → {updated, changes, conflicts}`
  - not undoable

### fill (7)

- `fill.add` — Add fill
  - params: `{ids?, paint? | color? (default #D9D9D9 or white for frames), replace? (true: it replaces every fill), regions? (a vector's regions by index: their own fills, as the regions selected in edit mode)}`
- `fill.copy` — Copy fill
  - params: `{id?, index? (default the top fill)}`
  - not undoable
- `fill.move` — Move fill
  - params: `{ids?, from, to, regions?} (indices in the fill list, bottom first)`
- `fill.paste` — Paste fill
  - params: `{ids?, index? (replace the fill there; without: add one), regions?}`
- `fill.pattern` — Pattern fill
  - params: `{source (layer id), ids?, index? (default the top fill), tile? (grid|horizontalHex|verticalHex), scale? (1 = the source's size), spacing? [x, y], align? (start|center|end), opacity?, visible?, blend?}  the source layer tiled; it updates as the source changes`
- `fill.remove` — Remove fill
  - params: `{ids?, index, regions?}`
- `fill.set` — Set fill
  - params: `{ids?, index?, paint | color, opacity?, visible?, blend?, regions? (a vector's regions by index: their own fills, as the regions selected in edit mode)}`

### layout (7)

- `layout.add` — Add auto layout
  - params: `{ids?, direction? (horizontal|vertical|grid)}`
  - shortcut Shift+A, menu Object
- `layout.detachAbsolutes` — Return absolute layers to the flow
  - params: `{ids?} — in these layers and everything inside them: visible absolute layers of auto layout frames that already sit where the flow would place them (within half a pixel) go back into the flow; others stay; no layer changes parent; returns {rounded: [], detached: [layer ids]}`
- `layout.fixSweep` — Tidy auto layout
  - params: ``{ids?} — in these layers and everything inside them: auto layout gap and padding to whole pixels (not where a variable sets them), then `layout.detachAbsolutes`; skips instance contents; returns {rounded: [frame ids], detached: [layer ids]}; a second run changes nothing``
- `layout.remove` — Remove auto layout
  - params: `{ids?}`
  - shortcut Alt+Shift+A, menu Object
- `layout.removeAll` — Remove all auto layout
  - params: `{ids?}  takes the auto layout off the frames and every frame nested in them at once (More layout options ▸ Remove all auto layout); instances and the layers inside them keep theirs`
- `layout.setTrack` — Set grid track size
  - params: `{ids?, axis: columns|rows, index (0-based), sizing: fixed|hug|fill, value? (fixed: px, default the track's current size; fill: fr, default 1)}`
- `layout.suggest` — Suggest auto layout
  - params: ``{ids?, direction? (horizontal|vertical|grid)}  splits each frame's layers into rows or columns by the gaps between them, wraps every band of several layers in a frame without fill that hugs it and does the same inside, so the layers keep their place where the gaps are even and the bands start at the same offset across the flow; the frame keeps its size, and the result carries `warnings` for gaps that differ, bands that start at different offsets (they line up at the smallest and some move) and layers that overlap. Instances and the layers inside them are refused. `direction` sets the top level's direction (nested frames follow the gaps); grid lays the layers out in one grid. A group is converted to a frame and several layers are wrapped in one, as Add auto layout does``
  - shortcut Ctrl+Alt+Shift+A, menu Object

### selection (7)

- `selection.applyColorStyle` — Apply selection color style
  - params: `{targets, style (id or name), library? (an enabled library: id, name or path; the style is then one it publishes, copied in linked and read-only)}; applies the color style to matching fill/stroke lists (text ranges keep typography)`
- `selection.bindColorVariable` — Apply selection color variable
  - params: `{targets, variable (id or name), library? (an enabled library: id, name or path; the variable is then one it publishes, copied in)}; binds the color variable to matching solid fill/stroke slots, replacing a color style there (text ranges with fills of their own take its value in the layer's modes)`
- `selection.colors` — Selection colors
  - params: `{ids?} → {colors: [{paint, targets}]}; includes descendants and text ranges`
  - not undoable
- `selection.createColorStyle` — Create selection color style
  - params: `{targets, name, description?} → {id}; makes a color style of the paint the targets share and applies it to them as selection.applyColorStyle does, keeping the variables bound to the paint; a name another style has, a target whose list holds other paints, or targets bound to different variables are refused`
- `selection.detachColor` — Detach selection color
  - params: `{targets}; unlinks the color style or variable of matching fill/stroke lists, keeping their values`
- `selection.selectColor` — Select layers with color
  - params: `{targets} → {ids}; selects the layers owning these paint slots`
  - not undoable
- `selection.setPaint` — Change selection color
  - params: `{targets: [{id, fills, index, range: [start,end] | null}], paint}`

### align (6)

- `align.bottom` — Align bottom
  - params: `{ids?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+S, menu Arrange
- `align.hcenter` — Align horizontal centers
  - params: `{ids?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+H, menu Arrange
- `align.left` — Align left
  - params: `{ids?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+A, menu Arrange
- `align.right` — Align right
  - params: `{ids?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+D, menu Arrange
- `align.top` — Align top
  - params: `{ids?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+W, menu Arrange
- `align.vcenter` — Align vertical centers
  - params: `{ids?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+V, menu Arrange

### effect (6)

- `effect.add` — Add effect
  - params: `{ids?, type? (dropShadow|innerShadow|layerBlur|backgroundBlur|noise|texture|glass), effect? {..}}`
- `effect.copy` — Copy effect
  - params: `{id?, index? (default the top effect)}`
  - not undoable
- `effect.move` — Move effect
  - params: `{ids?, from, to} (indices in the effect list, bottom first)`
- `effect.paste` — Paste effect
  - params: `{ids?, index? (replace the effect there; without: add one)}`
- `effect.remove` — Remove effect
  - params: `{ids?, index}`
- `effect.set` — Set effect
  - params: `{ids?, index, effect {..}}`

### node (6)

- `node.create` — Create layer
  - params: `{type: rectangle|ellipse|polygon|star|line|arrow|vector|text|frame|section|component|slice, x?, y? (relative to the parent frame; groups don't count), width?, height?, parent? (id; default: the page), index?, name?, text? | characters? (for text), path? | points? (vector: SVG path data | [[x,y],..]; x/y move their own origin, so the layer's left/top is x/y plus their box's unscaled offset), closed? (vector), props? {node.set keys}, select? (default true), children? ([node.create params without parent, each with children? of its own]: made inside it in the same undo step; the result mirrors the tree, {id, children: [{id, children?}, …]})}`
- `node.find` — Find layers
  - params: `{root? (strict descendants; default current page), name?, type? (canonical layer type), text?, component? (main component name), orphaned?: bool (instances without a main if true, with a main if false), limit? (0-10000; default 100)}: every filter must match; name, text and component are case-insensitive substrings, type is exact (any case); returns {ids, total} and does not select`
  - not undoable
- `node.get` — Get layer
  - params: `{id, fields?: [node keys], outline?: bool (not with fields)}`
  - not undoable
- `node.reorder` — Reorder layer
  - params: `{id, index}`
- `node.reparent` — Move layer into
  - params: `{ids?, parent, index? (final position among parent's children, bottom first; default top)}`
- `node.set` — Set properties
  - params: `name, visible, locked, opacity (0-1 or "50%"), blend, x, y (relative to the parent frame; groups don't count), width, height, rotation (degrees), absoluteRotation (degrees on the page: the layer's angle plus its parents', what the Design panel's field shows; one of the two per call), fills (paints or colours; gradients as {type: linearGradient|radialGradient|angularGradient|diamondGradient, stops: ["#hex", ...], from?, to?} too), fill (colour, {$var: variable id or name}, or "none"/null: no fill), strokes, stroke (colour, {$var: variable id or name}, or "none"/null: no stroke), strokeWeight, strokeAlign (inside|center|outside), strokeSides [t,r,b,l], strokeTopWeight / strokeRightWeight / strokeBottomWeight / strokeLeftWeight (one side; turns on individual strokes), strokeCap / startCap / endCap, strokeJoin, miterAngle (degrees: sharper joins bevel; or miterLimit as a ratio), dashes [..], dashCap (none|round|square; null: dashes take startCap and endCap), widthProfile (preset uniform|wedge|taper|eye|rounded|pinch, [[t, scale], ...] or null), brush (preset id, {preset, spacing, sizeJitter, rotationJitter, scatter, seed} or null), cornerRadius (n or [tl,tr,br,bl]), cornerStyle (round|chamfer|concave|notch), cornerSmoothing (0-1), effects, clip, isMask, layout (null|horizontal|vertical|grid|{...}), gap, crossGap, padding (n or [t,r,b,l]), paddingTop/Right/Bottom/Left, mainAlign (min|center|max, or the auto gaps spaceBetween|spaceAround|spaceEvenly), crossAlign (min|center|max|baseline: first text baselines, horizontal layouts), contentAlign (wrapped lines: auto = packed where crossAlign says | spaceBetween), wrap (rows of a horizontal layout, columns of a vertical one), strokesIncluded (the frame's inside stroke takes up space), reverseZ (canvas stacking: true = first on top), columnGap / rowGap (aliases of gap / crossGap), gridColumns, gridRows, columnTracks / rowTracks ([120 | "1fr" | "auto" | {sizing, value}]), gridColumn / gridRow (0-based cell anchor, null = auto), gridColumnSpan, gridRowSpan, gridAlignH / gridAlignV (a grid child's alignment in its cell: min|center|max, auto/null = the frame's), sizingH / sizingV (fixed|hug|fill), absolute (ignore auto layout; follows constraints), minWidth, maxWidth, minHeight, maxHeight (null removes), constraints {horizontal, vertical}, grids, exports, characters, fontFamily, fontStyle, fontWeight (a number: 400 Regular, 600 Semi Bold — the nearest face the family has), fontSize, lineHeight (auto|px|"150%"), letterSpacing (px|"2%"), textAlign (left|center|right|justified), textAlignVertical, textAutoResize (widthAndHeight|height|none|truncate), wordBreak (normal|keepAll: Korean wraps word by word), textDecoration, textDecorationStyle (solid|dotted|wavy), textDecorationThickness / textDecorationOffset (auto|px|"10%" of the font size; the offset runs from the baseline down to an underline's top edge), textDecorationSkipInk (underlines break around descenders), textDecorationColor (colour, or auto/null: the text's), textCase (original|upper|lower|title|smallCaps), paragraphSpacing, paragraphIndent, listStyle (none|bulleted|numbered; with start/end: the paragraphs those chars touch), indentation (list nesting level 0-8, same range rule), listSpacing (px between list items, in place of paragraphSpacing), wrapStyle (auto|balance|pretty; with start/end: the paragraphs those chars touch), hangingPunctuation, hangingList (markers outside the box), leadingTrim (vertical trim: none|capHeight), maxLines, features ({tag: bool}, e.g. {"liga": false, "tnum": true}), fontVariations / variationSettings ({axis: number}, e.g. {"wght": 550, "wdth": 85}; null = none), path (a vector's SVG path data: replaces its geometry, keeping the layer, its paints, styles and bindings; width/height in the same call scale it as node.create does; its own box goes at the layer's x/y, or with x/y given, at x + its left edge and y + its top as node.create places it), pointCount, innerRadius, arcStart, arcSweep, arcInner, booleanOperation (a boolean group's operation, or an operand's own; null: the group's), operandOperation (a layer in a boolean group: how it combines with the operands below it; null: the group's), constrainProportions, description, interactions, overflow, pluginData {k: v}`

### shape (6)

- `shape.arrow` — Arrow
  - params: `{x, y, width (length), parent?, index?, name?, props?, select? (default true)}`
- `shape.ellipse` — Ellipse
  - params: `{x, y, width, height, parent?, index?, name?, props?, select? (default true)}`
- `shape.line` — Line
  - params: `{x, y, width (length), parent?, index?, name?, props? {rotation}, select? (default true)}`
- `shape.polygon` — Polygon
  - params: `{x, y, width, height, parent?, index?, name?, props? {pointCount}, select? (default true)}`
- `shape.rectangle` — Rectangle
  - params: `{x, y, width, height, parent?, index?, name?, props?, select? (default true)}`
- `shape.star` — Star
  - params: `{x, y, width, height, parent?, index?, name?, props? {pointCount, innerRadius}, select? (default true)}`

### widget (6)

- `widget.click` — Click widget
  - params: `{id (a widget or a layer in one), target (see widget.list), fuel?} calls the widget's plugin back, which redraws it; one undo step → like widget.insert`
  - not undoable
- `widget.hover` — Hover widget
  - params: `{ids? [layers of widgets]} shows their hover styles, as the canvas does while the pointer is over a widget: a live preview without an undo step, which the next command (or no ids) ends → {hovering}`
  - not undoable
- `widget.insert` — Insert widget
  - params: `{plugin (a widget plugin's id), x?, y? (top-left; default: centred in the view), fuel?} the plugin draws it; one undo step → {id, plugin, state, targets, output, logs, calls, fuel}`
  - not undoable
- `widget.list` — List widgets
  - params: `{} → {widgets: [{id, plugin, name, page, state, targets, fields, menu}]}`
  - not undoable
- `widget.menu` — Widget menu
  - params: `{id (a widget or a layer in one), item (see widget.list), value? (a toggle: on or off, default the opposite of now; a colour: one of its options), fuel?} picks an item of the widget's property menu: the plugin is called back; one undo step → like widget.insert`
  - not undoable
- `widget.setText` — Edit widget field
  - params: `{id (a widget or a layer in one), field (see widget.list), value (text, up to 1000 characters), fuel?} sets an editable field as typing in it would: the value goes into the state under the field's name and the plugin is called back; one undo step → like widget.insert`
  - not undoable

### bool (5)

- `bool.exclude` — Exclude selection
  - params: `{ids?} — layers inside boolean groups: sets their own operation (how each combines with the operands below it); one boolean group: sets its operation (every operand follows it); otherwise wraps the layers in a new boolean group`
  - shortcut Alt+Shift+E, menu Object/Boolean groups
- `bool.flatten` — Flatten boolean
  - params: `{ids?}`
  - menu Object/Boolean groups
- `bool.intersect` — Intersect selection
  - params: `{ids?} — layers inside boolean groups: sets their own operation (how each combines with the operands below it); one boolean group: sets its operation (every operand follows it); otherwise wraps the layers in a new boolean group`
  - shortcut Alt+Shift+I, menu Object/Boolean groups
- `bool.subtract` — Subtract selection
  - params: `{ids?} — layers inside boolean groups: sets their own operation (how each combines with the operands below it); one boolean group: sets its operation (every operand follows it); otherwise wraps the layers in a new boolean group`
  - shortcut Alt+Shift+S, menu Object/Boolean groups
- `bool.union` — Union selection
  - params: `{ids?} — layers inside boolean groups: sets their own operation (how each combines with the operands below it); one boolean group: sets its operation (every operand follows it); otherwise wraps the layers in a new boolean group`
  - shortcut Alt+Shift+U, menu Object/Boolean groups

### codeConnect (5)

- `codeConnect.export` — Export code connections
  - params: `{path? (write it there, e.g. figcraft.connect.json in the code repository; other top-level keys of a file already there stay, and so do the links of components this file doesn't have; a file there it can't read is left alone and the export refused)}  every component's links as {version: 1, links: [{component (its name), language, importPath, name, template, source?, values?, notes?}]}, sorted  → {text, links} or {path, links}`
  - not undoable
- `codeConnect.import` — Import code connections
  - params: `{json (the connect JSON as codeConnect.export writes it: an object or JSON text) | path (a figcraft.connect.json)}  links each entry to every component or set of that name (replacing its link for the language); invalid entries and unknown components are skipped with a warning  → {linked, warnings}`
- `codeConnect.list` — List code connections
  - params: `{ids? | id? (the components those layers are, use or hold; default every component in the file), unmapped? (only those without a link), root? (the code repository: says if each link's source is there)}  → {components: [{id, name, type, mapped, properties, links: [{language, importPath, import, name, template, snippet, source?, sourceFound?, values?, notes?}]}], mapped, unmapped}`
  - not undoable
- `codeConnect.remove` — Disconnect from code
  - params: `{id? (component, set or instance; default the selection), language? (omit: every language)}  → {component, removed}`
- `codeConnect.set` — Connect to code
  - params: `{id? (component, set or instance; default the selection), language?: react|leptos|vue|swiftui|compose|arkui|flutter|uno|raw (default react; raw: the template as written, no import line or escaping), importPath? (not for raw), name? (default the generated name), template? (default a call passing every property), source? (the file, relative to the code repository), values? ({property: {design value: code value}}), notes?}  links the component (its set, for a variant) to its code component; fields left out keep their current value. Placeholders: {property} (its name or parameter name) and {property ? "a" : "b"}; other {…} stay as written  → {component, language, code (the snippet for the layer), unknown (placeholder names that aren't properties)}`

### design (5)

- `design.assert` — Assert design
  - params: ``{scope?: selection|page|document (default: selection when something is selected, else page), ids?: [layer ids] (instead of scope), rules?: [rule ids], preset?: recommended|strict|accessibility (default: the file's), modes?: {collection: mode} (resolve bound colours in these variable modes), failOn?: low|medium|high (default high), minScore?: 0-100 (default 0), limit?: 1000-1000000 (nodes before the audit says truncated; default 50000), allowSkipped?: bool (default false; passes a gate naming a rule the file disables or its preset excludes — never a truncated audit or a measure cap)} → {ok: true, score, counts}  fails with an error when a finding at or above failOn exists, the score is below minScore, or the audit could not check a rule it asked for (truncated at the node limit it ran with, past a measure cap, or skipped by the file's settings: what it did not reach is unchecked, so narrow the scope, filter the rules or raise `limit`); read-only, for CI``
  - not undoable
- `design.audit` — Check design
  - params: `{scope?: selection|page|document (default: selection when something is selected, else page), ids?: [layer ids] (instead of scope), rules?: [rule ids], minSeverity?: low|medium|high (default low), preset?: recommended|strict|accessibility (default: the file's), modes?: {collection: mode} (resolve bound colours in these variable modes; the contrast check uses them), limit?: 1000-1000000 (nodes before the report says truncated; default 50000)} → {preset, grid, modes?, scope, score, counts: {high, medium, low}, byRule: {rule: count}, nodes, limit, findings: [{rule, severity, node, path, message, fixable, suggestion?}], truncated, unchecked: [{rule, reason, layers?}]}  reads the design and reports the AI-slop tells; changes nothing (unchecked names the rules the run could not check: truncated, or a measure cap)`
  - not undoable
- `design.configure` — Configure design review
  - params: `{preset?: recommended|strict|accessibility, grid?: 1-64 (px, default 4), radii?: [px] (empty: the grid scale and a pill), brand?: [colour] (accent colours the file owns), disabled?: [rule ids] (rules off in this file), reset?: bool} → {preset, grid, radii, brand, disabled}  changes the file's design review settings in one undo step; audit, fix and assert use them from then on`
- `design.fix` — Fix design
  - params: `{scope?: selection|page|document (default: selection when something is selected, else page), ids?: [layer ids] (instead of scope), rules?: [rule ids], preset?: recommended|strict|accessibility (default: the file's), exact?: bool (with ids: repair only findings on those layers, not their descendants), limit?: 1000-1000000 (nodes the walk looks at; default 50000), dryRun?: bool (default false)} → {scope, dryRun, changed, skipped, byRule, before: {score, counts, nodes, findings}, after: {score, counts, nodes, findings}}  repairs the findings marked fixable in one undo step; content, naming and gradients are left alone`
- `design.rules` — List design rules
  - params: `{} → {rules: [{id, severity, fixable, description, presets}], presets: [{id, description}]}`
  - not undoable

### doc (5)

- `doc.home` — Home
  - params: `{}`
  - not undoable
- `doc.list` — List documents
  - params: ``{}  → [{index, id, name, path?, dirty, active}]: `id` names the file in a control or MCP call's `document`; `path` only for the user's own scripts, not AI agents or plugins``
  - not undoable
- `doc.nextTab` — Next tab
  - params: `{}`
  - shortcut Ctrl+Tab, not undoable
- `doc.previousTab` — Previous tab
  - params: `{}`
  - shortcut Ctrl+Shift+Tab, not undoable
- `doc.switch` — Switch document
  - params: `{index}`
  - not undoable

### guide (5)

- `guide.add` — Add guide
  - params: `{vertical (bool), offset, frame? | page?} → {index}`
- `guide.clear` — Remove all guides
  - params: `{frame? | page?}`
- `guide.move` — Move guide
  - params: `{index, offset, frame? | page?}`
- `guide.remove` — Remove guide
  - params: `{index?, frame? | page?} (no index: the selected guide)`
- `guide.select` — Select guide
  - params: `{index?, frame? | page?}  a ruler guide to delete or nudge (deselects layers; no index: none)`
  - not undoable

### dev (4)

- `dev.compare` — Compare changes
  - params: ``{id? (default the first selected layer), version? (a version id from version.list: compare with that saved version instead; any top-level frame or section), show? (open the compare view in the app)} → {id, name, changed, snapshot, added, removed, modified, truncated, version: {id, name, time} | null, changes: [{id, name, type, change: added|removed|changed, depth, layers, properties?: [{section, property, before, after, text}]}]}  what changed in a ready-for-dev frame or section since it was marked, or since the version (`snapshot` is false when that isn't known: a file from before snapshots were kept)``
  - not undoable
- `dev.focus` — Focus view
  - params: ``{id? (a top-level frame or section; default the selection) | direction?: next|previous (the next ready-for-dev one, across pages)} → {id, name, page, index, count}  show only that layer on the canvas (Escape or `dev.unfocus` ends it)``
  - not undoable
- `dev.resolveChange` — Resolve change
  - params: `{ids?, reason?} (ready-for-dev frames and sections that changed since they were marked go back to Ready for dev; the reason is kept)`
- `dev.unfocus` — Exit focus view
  - params: `{} → {focused: false}`
  - not undoable

### devResource (4)

- `devResource.add` — Add dev resource
  - params: `{id? (default the first selected layer), url (http or https), name? (default the URL without its scheme)}  a link for developers on the layer; an instance also shows its main component's → {id, index}`
- `devResource.edit` — Edit dev resource
  - params: `{id?, index (of the layer's own), url?, name?}  → {id, index}`
- `devResource.list` — List dev resources
  - params: `{id? (default the first selected layer)}  the layer's links, its own first, then inherited from its main component and that component's set → [{name, url, index? (own), from? (the layer it comes from)}]`
  - not undoable
- `devResource.remove` — Remove dev resource
  - params: `{id?, index? (omit: every dev resource of the layer's own)}  → {removed}`

### help (4)

- `help.about` — About FigCraft
  - params: `{}`
  - not undoable, menu Help
- `help.gettingStarted` — Getting started
  - params: `{show? (default true; false closes them)}  the Getting started tips on the home screen: shows them again (the app opens the home screen), or closes them until asked for → {shown}`
  - not undoable, menu Help
- `help.page` — Help page
  - params: `{}`
  - not undoable, menu Help
- `help.shortcuts` — Keyboard shortcuts
  - params: `{}`
  - shortcut Ctrl+Shift+?, not undoable, menu Help

### icons (4)

- `icons.download` — Download icon library
  - params: `{library}  downloads an icon library (a pinned, checksum-verified npm archive) on a thread of its own and unpacks its SVGs into FigCraft's icons folder; refused while the user has downloading icons turned off (only the user turns it on, with Download in the Icons tab). Call again or call icons.libraries to see its progress → {id, name, installed, state?: downloading|failed, done?, total?, error?}`
  - not undoable
- `icons.insert` — Insert icon
  - params: `{library, name, variant? (Phosphor: regular|thin|light|bold|fill|duotone; Bootstrap: regular|fill), size? (px, 1–4096, default 24), color? (hex or CSS name, default black), x?, y? (its centre; default: the middle of the view)}  places a downloaded icon as a frame of vector layers on the current page and selects it → {id}`
- `icons.libraries` — Icon libraries
  - params: `{}  the icon libraries (Phosphor Icons, Bootstrap Icons), whether each is downloaded, and whether downloading them is turned on → {allowed, libraries: [{id, name, licence, variants, installed, state?: downloading|failed, done?, total?, error?}]}`
  - not undoable
- `icons.search` — Search icons
  - params: `{query? (words the name holds; empty: all), library? (default: every downloaded one), variant? (default: the library's first), limit? (default 200, at most 2000)}  icons of the downloaded libraries by name → {icons: [{library, variant, name}], total}`
  - not undoable

### shapeBuilder (4)

- `shapeBuilder.merge` — Merge regions
  - params: ``{ids?, regions?: [i, ...], points?: [[x, y], ...] (page)} → {id, changed, removed, outlines, regions} — one new shape from the regions, styled like the top-most fill or stroke over the first selected region (using its vector-region paints); the shapes lose those areas (strokes of the shapes involved become outlined vectors: `outlines`)``
- `shapeBuilder.mode` — Shape builder mode
  - params: `{mode: merge|remove} (what a click does; Alt does the other)`
  - not undoable
- `shapeBuilder.regions` — Shape builder regions
  - params: `{ids?} → {sources (bottom to top), regions: [{index, path (SVG, page), sources (top-most first), parts: [{id, stroke}] (the fills and outlined strokes covering it, top-most first), bounds [x, y, w, h], point [x, y] inside}]} — visible strokes take part as their outlined areas, so stroked lines and open paths split regions`
  - not undoable
- `shapeBuilder.remove` — Remove regions
  - params: `{ids?, regions?: [i, ...], points?: [[x, y], ...] (page)} → {changed, removed, outlines, regions} — the shapes (and strokes) covering the regions lose them`

### devMode (3)

- `devMode.addMeasurement` — Add measurement
  - params: ``{from? (default the first selected layer), to? (a layer on the same page), side? (top|right|bottom|left)}  keeps a measurement on the canvas: between `from` and `to`, across one side of `from`, or (neither) to the layer around it; Developer Mode draws it and it follows the layers → {from, index, lines}``
- `devMode.measurements` — List measurements
  - params: `{page? (default the current page), id? (only those from or to this layer)}  → [{from, fromName, index, to?, toName?, side?, labels, lines: [{x0, y0, x1, y1, label, dashed}]}] (page space)`
  - not undoable
- `devMode.removeMeasurement` — Remove measurement
  - params: `{from? (default the first selected layer), index? (omit: every measurement starting from the layer)}  → {removed}`

### export (3)

- `export.add` — Add export setting
  - params: `{ids?, setting? {size: 2x|512w|512h|{by: scale|width|height, value}, suffix?, format?: png|jpg|svg|pdf|webp|xml (Android Vector Drawable), bleed? (PDF: points, or with a unit: "3mm", "0.125in", "9pt"), cropMarks?, bleedMarks?, cmyk? (PDF print options), vdCompat? (XML: bestEffort|exact|ignore), colorProfile? (PNG, JPG and WebP: sameAsFile|srgb|displayP3), quality? (JPG: 1-100, default 90)}} (without a setting: 1x, then one scale step up with an "@2x"-style suffix)`
- `export.remove` — Remove export setting
  - params: `{ids?, index}`
- `export.update` — Edit export setting
  - params: `{ids?, index, size? (2x|512w|512h|{by, value}), suffix?, format? (png|jpg|svg|pdf|webp|xml: Android Vector Drawable), bleed? (PDF: points, or with a unit: "3mm", "0.125in", "9pt"), cropMarks?, bleedMarks?, cmyk? (PDF print options), vdCompat? (XML: bestEffort|exact|ignore), colorProfile? (PNG, JPG and WebP: sameAsFile (the document's profile when it exports)|srgb|displayP3; kept when the format changes), quality? (JPG: 1-100), contentsOnly?, includeBoundingBox?, svgOutlineText?, svgIdAttribute?, svgSimplifyStroke?}`

### frame (3)

- `frame.create` — Create frame
  - params: `{preset? (name from FRAME_PRESETS), x?, y?, width?, height?, parent?, index?, name?, props?, select? (default true)} (a preset without x/y lands to the right of the page's frames)`
- `frame.presets` — List frame presets
  - params: `{}`
  - not undoable
- `frame.swapOrientation` — Swap orientation
  - params: `{ids?} (portrait ⇄ landscape: width and height trade places)`

### grid (3)

- `grid.add` — Add layout grid
  - params: `{ids?, grid? {kind: grid|columns|rows, ..}}`
- `grid.move` — Move layout grid
  - params: `{ids?, from, to} (indices in the layout grid list, bottom first)`
- `grid.remove` — Remove layout grid
  - params: `{ids?, index}`

### responsive (3)

- `responsive.list` — List screen size versions
  - params: `{ids? | id? (what is stated about those layers; default every marked frame)}  only what the designer stated, nothing inferred  → {versions: [{group, frames: [{id, name, viewport, width, height, page}]}], rules?: [{id, layer, text}], explicit?, truncated? (true: too many layers to read every rule)}`
  - not undoable
- `responsive.rule` — Add responsive rule
  - params: `{id? (default the first selected layer), text (e.g. "Sidebar becomes a drawer below 768 px")}  a note in the Responsive annotation category, made if the file lacks it`
- `responsive.set` — Mark as screen size version
  - params: `{ids? (frames or sections; default the selection), viewport: mobile|tablet|desktop (null: clear), group? (the design they are versions of; null or left out on a new mark: each frame's name)}  says which version of a design a frame is, in its layer data`

### app (2)

- `app.actions` — Actions
  - params: `{}`
  - shortcut Cmd+K, not undoable, menu Tools
- `app.preferences` — Preferences
  - params: `{}`
  - shortcut Cmd+,, not undoable, menu Preferences

### distribute (2)

- `distribute.horizontal` — Distribute horizontal spacing
  - params: `{ids?, spacing?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+Shift+H, menu Arrange
- `distribute.vertical` — Distribute vertical spacing
  - params: `{ids?, spacing?} (in vector edit mode without ids: the selected points, and nothing moves with none selected)`
  - shortcut Alt+Shift+V, menu Arrange

### font (2)

- `font.download` — Download font
  - params: `{family}  downloads a missing font family from the font store (Google Fonts, Noto: pinned, checksum-verified files installed into the Craft apps' shared font folder) on a thread of its own; refused while the user has downloading turned off (only the user turns it on, in Text ▸ Missing fonts). Call again to see its progress; once it is installed, the call fits the open document's text to it (text.refit) → {family, state: downloading|installed, done?, total?, refitted?}`
- `font.downloads` — Font downloads
  - params: `{}  this session's font downloads and whether downloading fonts is turned on → {allowed, downloads: [{family, state: downloading|installed|failed, done?, total?, error?}]}`
  - not undoable

### layers (2)

- `layers.collapseAll` — Collapse layers
  - params: `{}`
  - shortcut Alt+L, not undoable, menu Object
- `layers.reparent` — Move layer into
  - params: `{ids (in the destination's stored child order), parent, index? (final position among parent's children, bottom first; default top)}`

### libraries (2)

- `libraries.open` — Libraries
  - params: `{}`
  - shortcut Alt+3, not undoable, menu Libraries
- `libraries.publish` — Publish library…
  - params: `{}  (opens the publish form in the Assets panel)`
  - not undoable, menu Libraries

### measure (2)

- `measure.distances` — Measure distances
  - params: `{ids? (default selection), to? (layer id; default the parent)} → {lines: [{x0, y0, x1, y1, label, dashed}]} (page space; what Alt-hover shows)`
  - not undoable
- `measure.padding` — Measure auto layout padding
  - params: `{id? (an auto layout frame or a child; default the selection)} → {frame, lines} (padding and gaps; what Shift+Alt-hover shows)`
  - not undoable

### plugins (2)

- `plugins.manage` — Manage plugins…
  - params: `` {}  opens the plugins window; returns the list like `plugin.list` ``
  - not undoable, menu Plugins
- `plugins.runLast` — Run last plugin
  - params: `{}`
  - shortcut Ctrl+Alt+Shift+P, not undoable, menu Plugins

### window (2)

- `window.focus` — Bring window to front
  - params: ``{id}  a window id (control channel `window.list`)``
  - not undoable
- `window.new` — New window
  - params: ``{path?, index?}  a new window with a new file, the file at `path`, or open file `index` moved into it``
  - not undoable, menu File

### command (1)

- `command.batch` — Run several commands
  - params: `{label?, onError?, commands: [{command, params, as?}]} (one undo step)`
  - not undoable

### data (1)

- `data.fill` — Fill copies with data
  - params: `{id (the frame to repeat), rows: [{<layer name>: text | {text?, fill? (#rrggbb), visible?, fit? (true or text.fit's {maxLines?, minSize?, orphans?}: size the text to its box)}, name? (the copy's name)}] (every layer with that name in the copy; up to 500 rows), gap? (between copies, placed in a row to the right; default 100), formats? ([{name?, width, height}]: each row once per size, the copy resized so its auto layout reflows and named <name>-<format name>; e.g. feed 1080×1350, story 1080×1920, square 1080×1080), dir? (export each copy there as <name>.<format>), format? (png|jpg|webp|svg|pdf; default png), scale? (default 1)}  one undo step  → {ids (the copies, in row order), missing (keys no layer is named), files? (paths written, one per copy: same file names get a numbered suffix), errors? ([{id, path, error}] for exports that failed; the copies stay)}`
  - not undoable

### paint (1)

- `paint.documentColors` — Document colours
  - params: `{page?, limit? (default 21)} → solid colours used on the page, most used first`
  - not undoable

### section (1)

- `section.toggleContents` — Hide/Show section contents
  - params: `{ids?, hidden? (default: hide unless all are hidden)} (a hidden section shows only its name and outline; its layers aren't drawn or hit)`

### session (1)

- `session.restore` — Restore last session
  - params: ``{session? (a saved session, as the control channel's `ui.inspect` gives it under `session.saved`: {windows: [{tabs: [{path, branch?} | {server, file}, page?, view?: [cx, cy, zoom]], front?, rect?: [x, y, width, height], maximized?, fullscreen?}]}; default: the one kept with the preferences, or the last run's when this run started without it)} → {windows, opened (tabs opened now), joining (your online files on their way from their servers), missing: [names of files that are gone]}: opens the saved windows' tabs again in order, with their page and view (a file that is open already is used as it is), and the app puts them in their windows where they were (a window that would be off every screen moves onto one). Headless (CLI, MCP): the tabs only``
  - not undoable

### template (1)

- `template.list` — List templates
  - params: `{}  the starter templates: [{id, name, description, kind (app|website|kit|media), size}]`
  - not undoable
