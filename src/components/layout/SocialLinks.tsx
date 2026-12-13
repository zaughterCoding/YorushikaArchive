// 首页顶栏社区 / 社交入口：GitHub 源码、QQ 交流群、小红书推文。
// 配色走「印泥色」令牌（--color-seal*），像盖印在纸面上的卡其暖褐墨，不抢主标题视线。
// ≥768px：品牌右侧一条细分割线 + 三枚小图标；<768px：折叠为一枚「…」按钮，展开纸质小卡片。
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Ellipsis } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'

const GITHUB_URL = 'https://github.com/zaughterCoding/YorushikaArchive'
const XHS_URL =
  'https://www.xiaohongshu.com/explore/6b1df842000000001100d04f?xsec_token=ABzzKKwAQMfFUQSUlLddJzlWfmN98nkmcNBfSbPK4svVc=&xsec_source=pc_user'
const QQ_GROUP = '875592429'

const ICON_BTN =
  'group/s relative flex size-8 items-center justify-center rounded-md text-seal/85 transition-colors hover:text-seal-strong focus-visible:text-seal-strong focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-seal/50'

/** 纸质小卡片（气泡 / 下拉共用外观） */
const PAPER =
  'rounded-lg border border-seal/30 bg-parchment text-parchment-ink shadow-[0_10px_24px_-12px_rgb(60_45_25/0.45),0_1px_0_rgb(255_255_255/0.5)_inset]'

/** 点外部 / Esc 关闭 */
function useDismiss(open: boolean, ref: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && close()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, ref, close])
}

/** 轻量 Tooltip：悬停 / 键盘聚焦时显示在图标正下方 */
function Tip({ children, hidden = false }: { children: ReactNode; hidden?: boolean }) {
  return (
    <span
      role="tooltip"
      className={`pointer-events-none absolute left-1/2 top-full z-50 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded px-2 py-1 font-serif text-[11px] leading-none opacity-0 transition-opacity duration-150 ${PAPER} ${
        hidden ? '' : 'group-hover/s:opacity-100 group-focus-visible/s:opacity-100'
      }`}
    >
      {children}
    </span>
  )
}

function CopyQQButton() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(t)
  }, [copied])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(QQ_GROUP)
      setCopied(true)
    } catch {
      // 非安全上下文 / 权限被拒时退回旧式复制；再失败则群号仍可手动选中复制
      const ta = document.createElement('textarea')
      ta.value = QQ_GROUP
      ta.setAttribute('readonly', '')
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      if (ok) setCopied(true)
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? '已复制群号' : `复制群号 ${QQ_GROUP}`}
      className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] leading-none transition-colors ${
        copied ? 'border-seal/40 text-seal-strong' : 'border-seal/30 text-seal hover:border-seal/60 hover:text-seal-strong'
      }`}
    >
      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
      <span aria-live="polite">{copied ? '已复制' : '复制'}</span>
    </button>
  )
}

function QQRow() {
  return (
    <div className="flex items-center gap-3 whitespace-nowrap">
      <span className="font-serif text-[13px]">
        QQ群：<span className="select-all font-mono tracking-wider">{QQ_GROUP}</span>
      </span>
      <CopyQQButton />
    </div>
  )
}

/* ---------- 图标 ---------- */

function GitHubIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

/** QQ 企鹅：完全实心剪影 */
function QQIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2C8.7 2 6.6 4.6 6.6 8v1.3C5.4 10.6 4.2 12.8 4.1 14.9c-.1 1.4.4 2 1 1.6.4-.3.8-.9 1.1-1.5.3 1.2.9 2.3 1.7 3.1-1 .4-1.6 1-1.4 1.6.3 1 2.4 1.2 4 .7.4-.1.8-.3 1-.5h1c.2.2.6.4 1 .5 1.6.5 3.7.3 4-.7.2-.6-.4-1.2-1.4-1.6.8-.8 1.4-1.9 1.7-3.1.3.6.7 1.2 1.1 1.5.6.4 1.1-.2 1-1.6-.1-2.1-1.3-4.3-2.5-5.6V8c0-3.4-2.1-6-5.4-6Z" />
    </svg>
  )
}

/** 小红书：深卡其实心圆角方块，内为白色「小红书」 */
function XhsIcon({ className = 'size-[22px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 22" className={className} aria-hidden>
      <rect
        width="22"
        height="22"
        rx="5"
        className="fill-seal-badge transition-colors group-hover/s:fill-seal-badge-strong group-focus-visible/s:fill-seal-badge-strong"
      />
      <text
        x="11"
        y="11.4"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#fff"
        fontSize="6.4"
        fontWeight={700}
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        小红书
      </text>
    </svg>
  )
}

/* ---------- 桌面：三枚图标 ---------- */

function QQButton() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const popId = useId()
  const close = useRef(() => setOpen(false)).current
  useDismiss(open, rootRef, close)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`QQ 交流群 (${QQ_GROUP})`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={popId}
        className={`${ICON_BTN} ${open ? 'text-seal-strong' : ''}`}
      >
        <QQIcon />
        <Tip hidden={open}>QQ 交流群 ({QQ_GROUP})</Tip>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={popId}
            role="dialog"
            aria-label="QQ 交流群"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className={`absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 px-3 py-2.5 ${PAPER}`}
          >
            {/* 气泡尖角 */}
            <span className="absolute -top-[5px] left-1/2 size-2.5 -translate-x-1/2 rotate-45 border-l border-t border-seal/30 bg-parchment" aria-hidden />
            <QQRow />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function LinkIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={ICON_BTN.replace('size-8', 'h-8 min-w-8 px-0.5')}>
      {children}
      <Tip>{label}</Tip>
    </a>
  )
}

/* ---------- 手机：折叠菜单 ---------- */

function MobileSocialMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const close = useRef(() => setOpen(false)).current
  useDismiss(open, rootRef, close)
  const item = 'flex items-center gap-2.5 rounded-md px-2 py-2 font-serif text-[13px] transition-colors hover:bg-seal/10'

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="社区与社交链接"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className={`flex size-7 items-center justify-center rounded-md text-seal/85 transition-colors hover:text-seal-strong ${open ? 'text-seal-strong' : ''}`}
      >
        <Ellipsis className="size-4" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label="社区与社交链接"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className={`absolute left-0 top-full z-50 mt-2 w-max min-w-[13rem] p-1.5 max-md:fixed max-md:inset-x-3 max-md:top-[calc(env(safe-area-inset-top)+58px)] max-md:mt-0 max-md:w-auto ${PAPER}`}
          >
            <a role="menuitem" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={item} onClick={close}>
              <GitHubIcon className="size-4 text-seal" />
              GitHub 源码
            </a>
            <a role="menuitem" href={XHS_URL} target="_blank" rel="noopener noreferrer" className={item} onClick={close}>
              <XhsIcon className="size-4" />
              小红书推文
            </a>
            <div className="mx-2 my-1 border-t border-dashed border-seal/30" />
            <div className="flex items-center gap-2.5 px-2 py-1.5">
              <QQIcon className="size-4 shrink-0 text-seal" />
              <QQRow />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** 首页顶栏的社区入口 */
export function SocialLinks() {
  return (
    <>
      <div className="flex items-center max-md:hidden">
        <span className="mr-3 h-4 w-px bg-[repeating-linear-gradient(to_bottom,var(--color-seal)_0_2px,transparent_2px_4px)] opacity-60" aria-hidden />
        <div className="flex items-center gap-1.5">
          <LinkIcon href={GITHUB_URL} label="GitHub 源码">
            <GitHubIcon />
          </LinkIcon>
          <QQButton />
          <LinkIcon href={XHS_URL} label="小红书推文">
            <XhsIcon />
          </LinkIcon>
        </div>
      </div>
      <div className="md:hidden">
        <MobileSocialMenu />
      </div>
    </>
  )
}
