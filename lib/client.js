window.__ModuleLoader__.load({
	id: "dsh-preset-description-tooltip",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region src/client/index.ts
		const name = "dsh-preset-description-tooltip-client";
		const inject = [];
		const STYLE_ID = "dsh-preset-description-tooltip/styles";
		const TOOLTIP_ID = "dpt-tooltip";
		const DESCRIPTION_SELECTOR = "[class*=\"_itemDesc\"]";
		const NAME_SELECTOR = "[class*=\"_itemName\"]";
		const css = `
.dpt_item{display:grid!important;grid-template-columns:minmax(0,1fr) 22px;align-items:center;gap:10px;width:100%;min-width:260px;max-width:360px!important}
.dpt_name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[role="menuitem"][class*="_selected"]:has(.dpt_item){background:var(--dsw-alias-button-ghost-active-fill)!important;box-shadow:inset 0 0 0 1px var(--dsw-alias-button-ghost-active-border)}
[role="menuitem"][class*="_selected"]:has(.dpt_item):hover{background:var(--dsw-alias-button-ghost-active-hover)!important}
[role="menuitem"]:has(.dpt_item)>svg[class*="_check"]{display:none!important}
.dpt_info{box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;width:20px;height:20px;min-width:20px;border:1px solid var(--dsw-alias-border-l2);border-radius:50%;background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-secondary)!important;font-size:0!important;line-height:1!important;cursor:help}
.dpt_info:hover{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-state-business-primary)!important}
.dpt_infoGlyph{font-family:ui-sans-serif,system-ui,sans-serif;font-size:12px;font-weight:650;line-height:1}
.dpt_tooltip{position:fixed;z-index:2147483647;box-sizing:border-box;width:max-content;max-width:min(320px,calc(100vw - 24px));padding:8px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-elevated,var(--dsw-alias-bg-base));box-shadow:0 8px 24px rgba(0,0,0,.16);color:var(--dsw-alias-label-primary);font-size:12px;font-weight:400;line-height:18px;white-space:normal;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .12s ease,visibility .12s ease}
.dpt_tooltip[data-visible="true"]{opacity:1;visibility:visible}
`;
		function ensureStyle() {
			const existing = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`);
			if (existing !== null) return existing;
			const style = document.createElement("style");
			style.dataset.plugin = "dsh-preset-description-tooltip";
			style.dataset.pluginCss = STYLE_ID;
			style.textContent = css;
			document.head.append(style);
			return style;
		}
		function ensureTooltip() {
			const existing = document.getElementById(TOOLTIP_ID);
			if (existing instanceof HTMLDivElement) return existing;
			const tooltip = document.createElement("div");
			tooltip.id = TOOLTIP_ID;
			tooltip.className = "dpt_tooltip";
			tooltip.setAttribute("role", "tooltip");
			document.body.append(tooltip);
			return tooltip;
		}
		function decorateDescriptions() {
			const descriptions = document.querySelectorAll(DESCRIPTION_SELECTOR);
			for (const descriptionNode of descriptions) {
				if (descriptionNode.dataset.dptDescription !== void 0) continue;
				const item = descriptionNode.parentElement;
				const nameNode = item?.querySelector(NAME_SELECTOR);
				const description = descriptionNode.textContent?.trim();
				if (item === null || nameNode === void 0 || nameNode === null || !description) continue;
				item.classList.add("dpt_item");
				nameNode.classList.add("dpt_name");
				descriptionNode.classList.add("dpt_info");
				descriptionNode.dataset.dptDescription = description;
				descriptionNode.setAttribute("aria-label", `说明：${description}`);
				descriptionNode.textContent = "";
				const glyph = document.createElement("span");
				glyph.className = "dpt_infoGlyph";
				glyph.setAttribute("aria-hidden", "true");
				glyph.textContent = "i";
				descriptionNode.append(glyph);
			}
		}
		function infoFromTarget(target) {
			return target instanceof Element ? target.closest(".dpt_info") : null;
		}
		function infoFromMenuItem(target) {
			if (!(target instanceof Element)) return null;
			return target.closest("[role=\"menuitem\"]")?.querySelector(".dpt_info") ?? null;
		}
		function showTooltip(info, tooltip) {
			const description = info.dataset.dptDescription;
			if (!description) return;
			tooltip.textContent = description;
			tooltip.dataset.visible = "true";
			const anchor = info.getBoundingClientRect();
			const box = tooltip.getBoundingClientRect();
			const gap = 8;
			const edge = 8;
			let left = anchor.right + gap;
			if (left + box.width > window.innerWidth - edge) left = anchor.left - box.width - gap;
			left = Math.max(edge, Math.min(left, window.innerWidth - box.width - edge));
			const top = Math.max(edge, Math.min(anchor.top + (anchor.height - box.height) / 2, window.innerHeight - box.height - edge));
			tooltip.style.left = `${Math.round(left)}px`;
			tooltip.style.top = `${Math.round(top)}px`;
		}
		function hideTooltip(tooltip) {
			delete tooltip.dataset.visible;
		}
		function restoreDescriptions() {
			const descriptions = document.querySelectorAll("[data-dpt-description]");
			for (const descriptionNode of descriptions) {
				const description = descriptionNode.dataset.dptDescription ?? "";
				const item = descriptionNode.parentElement;
				const nameNode = item?.querySelector(".dpt_name");
				descriptionNode.textContent = description;
				descriptionNode.classList.remove("dpt_info");
				descriptionNode.removeAttribute("aria-label");
				delete descriptionNode.dataset.dptDescription;
				nameNode?.classList.remove("dpt_name");
				item?.classList.remove("dpt_item");
			}
		}
		function apply(ctx) {
			ctx.effect(() => {
				const style = ensureStyle();
				const tooltip = ensureTooltip();
				const observer = new MutationObserver(decorateDescriptions);
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
				decorateDescriptions();
				const onPointerOver = (event) => {
					const info = infoFromTarget(event.target);
					if (info !== null) showTooltip(info, tooltip);
				};
				const onPointerOut = (event) => {
					const info = infoFromTarget(event.target);
					if (info === null || event.relatedTarget instanceof Node && info.contains(event.relatedTarget)) return;
					hideTooltip(tooltip);
				};
				const onFocusIn = (event) => {
					const info = infoFromMenuItem(event.target);
					if (info !== null) showTooltip(info, tooltip);
				};
				const onFocusOut = () => hideTooltip(tooltip);
				document.addEventListener("pointerover", onPointerOver, true);
				document.addEventListener("pointerout", onPointerOut, true);
				document.addEventListener("focusin", onFocusIn, true);
				document.addEventListener("focusout", onFocusOut, true);
				return () => {
					observer.disconnect();
					document.removeEventListener("pointerover", onPointerOver, true);
					document.removeEventListener("pointerout", onPointerOut, true);
					document.removeEventListener("focusin", onFocusIn, true);
					document.removeEventListener("focusout", onFocusOut, true);
					restoreDescriptions();
					tooltip.remove();
					style.remove();
				};
			}, "preset-description-tooltip: decorate preset picker");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map