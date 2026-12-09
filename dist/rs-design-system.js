// src/components/combobox/combobox.js
var e = '[role="option"]',
  t = "combobox__option--active"
function n(n) {
  let r = n.querySelector(".combobox__input"),
    i = n.querySelector(".combobox__popup"),
    a = n.querySelector(".combobox__listbox"),
    o = n.querySelector(".combobox__empty"),
    s = n.querySelector(".combobox__value"),
    c = [...a.querySelectorAll(e)],
    l = new AbortController(),
    { signal: u } = l,
    d = null,
    f = (e) => e.textContent.trim(),
    p = () => c.find((e) => e.getAttribute("aria-selected") === "true"),
    m = () => c.filter((e) => !e.hidden),
    h = () => !i.hidden,
    g = (e) => {
      ;(d?.classList.remove(t),
        (d = e),
        e
          ? (e.classList.add(t),
            r.setAttribute("aria-activedescendant", e.id),
            e.scrollIntoView({ block: "nearest" }))
          : r.removeAttribute("aria-activedescendant"))
    },
    _ = (e) => {
      let t = e.trim().toLowerCase()
      c.forEach((e) => {
        e.hidden = t !== "" && !f(e).toLowerCase().includes(t)
      })
      let n = m().length === 0
      ;((a.hidden = n), o && (o.hidden = !n), d?.hidden && g(null))
    },
    v = () => {
      if (h()) return
      let e = p()
      ;(_(e && r.value === f(e) ? "" : r.value),
        (i.hidden = !1),
        r.setAttribute("aria-expanded", "true"))
    },
    y = () => {
      ;((i.hidden = !0), r.setAttribute("aria-expanded", "false"), g(null))
    },
    b = (e) => {
      c.forEach((t) => {
        t.setAttribute("aria-selected", String(t === e))
      })
      let t = e?.dataset.value ?? "",
        i = e ? f(e) : ""
      ;((r.value = i),
        s && (s.value = t),
        n.dispatchEvent(
          new CustomEvent("combobox:change", {
            bubbles: !0,
            detail: {
              value: t,
              label: i,
            },
          })
        ))
    },
    x = (e) => {
      let t = m()
      if (t.length === 0) return
      let n = t.indexOf(d),
        r =
          n === -1 ? (e > 0 ? 0 : t.length - 1) : (n + e + t.length) % t.length
      g(t[r])
    }
  ;(r.addEventListener(
    "input",
    () => {
      ;(v(), _(r.value), g(null))
    },
    { signal: u }
  ),
    r.addEventListener("click", v, { signal: u }),
    r.addEventListener(
      "keydown",
      (e) => {
        switch (e.key) {
          case "ArrowDown":
            if ((e.preventDefault(), !h() && (v(), e.altKey))) return
            x(1)
            break
          case "ArrowUp":
            ;(e.preventDefault(), v(), x(-1))
            break
          case "Enter":
            h() && d && (e.preventDefault(), b(d), y())
            break
          case "Escape":
            h()
              ? (e.preventDefault(), y())
              : r.value && (e.preventDefault(), b(null))
            break
          case "Tab":
            y()
        }
      },
      { signal: u }
    ),
    i.addEventListener("mousedown", (e) => e.preventDefault(), { signal: u }),
    a.addEventListener(
      "click",
      (t) => {
        let n = t.target.closest(e)
        n && (b(n), y())
      },
      { signal: u }
    ),
    n.addEventListener(
      "focusout",
      (e) => {
        if (n.contains(e.relatedTarget)) return
        y()
        let t = p()
        r.value = t ? f(t) : ""
      },
      { signal: u }
    ),
    y())
  let S = p()
  return (
    S && ((r.value = f(S)), s && (s.value = S.dataset.value ?? "")),
    () => l.abort()
  )
}
function r(e = document) {
  return [...e.querySelectorAll(".combobox")].map(n)
}
export { n as initCombobox, r as initComboboxes }
