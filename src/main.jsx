import React, { useEffect, useState, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Diagram } from './Diagram.jsx'
import units from './units.json'
import cases from './cases.json'
import './style.css'
const projects = [
  ['ai', '自学 AI', 'V3.2', '从 Python 到视觉模型', '工具与编程 / Flower AI / 多模态应用'],
  ['board', '嵌入式 CT107D', 'U0–U7', '可编程电子测量与计数仪', '板级控制 / 事件计数 / 测量与交付'],
  ['edge', 'EdgeGuard', 'V2.0', '可信边缘多模态 AI', '受控拒答 / 视觉证据 / 边缘部署'],
]
const courses = units.flatMap((u, n) =>
  u.blocks.map((block, i) => {
    const p = n < 18 ? 0 : n < 26 ? 1 : 2
    const id = p === 2 ? 'E' + u.key.slice(-1) + '-' + (i + 1) : u.key
    return {
      ...u,
      p,
      id,
      i,
      block,
      heading: p === 2 ? block[0] : u.title,
      stage:
        p === 2
          ? u.key + ' ' + u.rq
          : p === 1
            ? n < 22
              ? '板级基础'
              : n < 24
                ? '事件与状态'
                : '集成验收'
            : n < 5
              ? '工具与编程'
              : n < 12
                ? 'Flower AI'
                : '智能体与视觉应用',
      extra: cases[id],
    }
  }),
)
const list = (p) => courses.filter((c) => c.p === p)
const href = (c) => '#/' + projects[c.p][0] + '/' + c.id
const route = (p) => '#/' + projects[p][0]
let failed = false
const mem = {}
function read(key) {
  try {
    return JSON.parse(localStorage.getItem('hub.edu.1.' + key)) ?? mem[key]
  } catch {
    failed = true
    return mem[key]
  }
}
function write(key, v) {
  mem[key] = v
  try {
    localStorage.setItem('hub.edu.1.' + key, JSON.stringify(v))
  } catch {
    failed = true
    document.body.classList.add('volatile')
  }
}
function recent(p) {
  return list(p).find((c) => c.id === read('recent' + p)) || list(p)[0]
}
function Art({ p }) {
  const id = ['ai', 'embedded', 'edgeguard'][p]
  const layers = [
    [58, 96],
    [31, 77, 123],
    [19, 57, 95, 133],
    [32, 78, 124],
    [57, 97],
  ]
  const x = (i) => 72 + i * 54
  const ticks = Array.from({ length: 8 }, (_, i) => i)
  return (
    <svg aria-hidden="true" className="art" viewBox="0 0 360 156" fill="none">
      <defs>
        <pattern id={id + 'Grid'} width="15" height="15" patternUnits="userSpaceOnUse">
          <circle r=".85" cx="7.5" cy="7.5" fill="currentColor" opacity=".28" />
        </pattern>
      </defs>
      <rect width="360" height="156" fill={'url(#' + id + 'Grid)'} />
      {id === 'ai' ? (
        <>
          {layers.slice(1).map((layer, i) => (
            <g key={i} stroke="currentColor">
              {layer.map((y) =>
                layers[i].map((a) => (
                  <line
                    key={a + '-' + y}
                    x1={x(i)}
                    x2={x(i + 1)}
                    y1={a}
                    y2={y}
                    opacity={Math.abs(a - y) < 50 ? 0.52 : 0.2}
                  />
                )),
              )}
            </g>
          ))}
          {layers.map((layer, i) => (
            <g key={i}>
              {layer.map((y, n) => (
                <g key={n} transform={'translate(' + x(i) + ' ' + y + ')'}>
                  <circle r="11" fill="currentColor" opacity=".11" />
                  <circle r="7" stroke="currentColor" strokeWidth="1.4" fill="#f0fffa" />
                  <circle r={n === 1 || i === 0 ? 4.5 : 2.4} fill="currentColor" />
                </g>
              ))}
            </g>
          ))}
          <path
            d="M0 58h65M0 96h65M295 57h65M295 97h65"
            stroke="currentColor"
            opacity=".48"
            strokeDasharray="4 4"
          />
        </>
      ) : id === 'embedded' ? (
        <g stroke="currentColor" strokeLinejoin="round">
          {[1, -1].map((sign) => (
            <g key={sign} transform={'translate(180 78) scale(' + sign + ' 1)'}>
              {ticks.map((i) => (
                <g key={i} transform={'translate(0 ' + (i - 3.5) * 10 + ')'}>
                  <path
                    d={'M51 0h' + (16 + Math.abs(3.5 - i) * 7) + 'l22 ' + (i < 4 ? -22 : 22) + 'h74'}
                    opacity=".46"
                  />
                  <rect x="43" y="-2.5" width="11" height="5" fill="white" />
                  <circle r="3.2" cx={89 + Math.abs(3.5 - i) * 7} cy={i < 4 ? -22 : 22} fill="white" />
                </g>
              ))}
              {ticks.map((i) => (
                <rect
                  key={i}
                  x={(i - 3.5) * 10 - 2.5}
                  y="43"
                  width="5"
                  height="11"
                  fill="white"
                  transform={'scale(1 ' + sign + ')'}
                />
              ))}
            </g>
          ))}
          <rect x="136" y="34" width="88" height="88" rx="8" fill="#95b4ec" strokeWidth="1.6" />
          <rect x="136" y="31" width="88" height="88" rx="8" fill="#d8e7ff" strokeWidth="1.6" />
          <rect x="146" y="41" width="68" height="68" rx="5" fill="#f4f8ff" />
          <circle cx="153" cy="48" r="2.5" fill="currentColor" />
          <path d="M151 84h9V65h13v19h14V65h12v19h10" strokeWidth="2.6" />
        </g>
      ) : (
        <g stroke="currentColor">
          {[36, 56, 78, 101].map((r) => (
            <ellipse
              key={r}
              cx="180"
              cy="78"
              rx={r * 1.19}
              ry={r * 0.64}
              opacity=".3"
              strokeDasharray={r === 101 ? '3 4' : ''}
            />
          ))}
          <path d="M30 45h52l32 32h124l36 36h70M20 110h76l34-34h100l28-28h78" opacity=".45" />
          {[
            [82, 45],
            [96, 110],
            [258, 48],
            [274, 113],
            [60, 78],
            [300, 78],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="4" fill="white" strokeWidth="1.5" />
          ))}
          <path
            d="M180 20q20 14 51 19v35q0 33-51 62-51-29-51-62V39q31-5 51-19Z"
            fill="#e4defa"
            strokeWidth="1.5"
          />
          <path d="M180 30q18 12 42 16v28q0 29-42 52-42-23-42-52V46q24-4 42-16Z" fill="#faf7ff" />
          <path d="M146 75q34-39 68 0-34 39-68 0Z" strokeWidth="1.8" fill="#ebe6ff" />
          <circle cx="180" cy="75" r="13" fill="white" />
          <circle cx="180" cy="75" r="7" fill="currentColor" />
          <circle cx="183" cy="72" r="2" fill="white" stroke="none" />
        </g>
      )}
    </svg>
  )
}

function Icon({ name }) {
  const paths = {
    book: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
    time: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l4 2',
    list: 'M9 6H21M9 12H21M9 18H21M3 6h1M3 12h1M3 18h1',
    check: 'M4 12l5 5L20 6',
    lab: 'M9 3h6M10 3v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8',
  }
  return (
    <svg
      className="ico"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
function Home() {
  return (
    <main className="home">
      <div className="intro">
        <h1>我的学习项目</h1>
        <span>3 个项目　·　40 课</span>
      </div>
      <div className="shelf">
        {projects.map(([id, name, ver, desc, path], p) => {
          const cur = recent(p),
            started = read('recent' + p),
            part = read(cur.id)?.part || 0
          return (
            <article key={id} className={'p' + p}>
              <a href={route(p)}>
                <Art p={p} />
                <div className="card">
                  <div className="titleline">
                    <h2>{name}</h2>
                    <small>{ver}</small>
                  </div>
                  <p>{desc}</p>
                </div>
              </a>
              <div className="card action">
                <div className="titleline">
                  <small>
                    <Icon name={started ? 'time' : 'book'} />
                    {started ? '上次学到' : '起始课程'}
                  </small>
                  <a href={route(p)}>课程目录 · {list(p).length} 课</a>
                </div>
                <a className="current" href={href(cur)}>
                  <b>{cur.id}</b>
                  {cur.heading}
                </a>
                <p>
                  {cur.stage}　/　{sections[part]}
                </p>
                <a className="button" href={href(cur)}>
                  {started ? '继续学习' : '开始学习'}
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
function Index({ p }) {
  const a = list(p),
    cur = recent(p),
    started = read('recent' + p)
  return (
    <main className={'catalog p' + p}>
      <div className="catalogHero">
        <div>
          <small>
            {projects[p][2]}　·　{a.length} 课
          </small>
          <h1>{projects[p][1]}</h1>
          <p>{projects[p][3]}</p>
          <a className="button" href={href(cur)}>
            {started ? '继续学习' : '开始学习'}　{cur.id}
          </a>
        </div>
        <Art p={p} />
      </div>
      {Array.from(new Set(a.map((c) => c.stage))).map((stage) => {
        const group = a.filter((c) => c.stage === stage)
        return (
          <div className="module" key={stage}>
            <h2>
              <Icon name="book" />
              {stage}
              {p === 2 && ' · ' + group[0].title}
            </h2>
            {group.map((c) => (
              <a key={c.id} className="row" aria-current={c === cur ? 'step' : undefined} href={href(c)}>
                <b>{c.id}</b>
                <span>{c.heading}</span>
                <small>
                  {read(c.id)?.done ? (
                    <>
                      <Icon name="check" />
                      已读
                    </>
                  ) : c === cur ? (
                    started ? (
                      '上次学到'
                    ) : (
                      '起始课'
                    )
                  ) : (
                    ''
                  )}
                </small>
              </a>
            ))}
          </div>
        )
      })}
    </main>
  )
}
function Text({ s }) {
  return s.split('\n\n').map((t, i) => (i % 2 ? <pre key={i}>{t}</pre> : <p key={i}>{t}</p>))
}
function Lab({ id }) {
  const [v, set] = useState(2)
  let label,
    max = 4,
    explain
  if (id === 'L08') {
    label = '步幅'
    const starts = Array.from({ length: Math.floor(4 / v) + 1 }, (_, i) => i * v)
    explain = '只容纳完整的三格窗口。起点 ' + starts.join('、') + '，一共 ' + starts.length + ' 个输出。'
  } else if (id === 'U3') {
    label = '目标间隔（ms）'
    max = 10
    explain =
      '12 MHz、12 分频，每毫秒 1000 次。预装 65536 − ' +
      1000 * v +
      ' = ' +
      (65536 - 1000 * v) +
      '。每次翻转，完整周期为 ' +
      v * 2 +
      ' ms。'
  } else if (id === 'E2-2') {
    label = '按分数从高到低保留的样本数'
    const wrong = [0, 1, 0, 1].slice(0, v).reduce((a, b) => a + b, 0)
    explain =
      '四次判断依次为对、错、对、错。覆盖率 ' +
      v +
      '/4，选择风险 ' +
      wrong +
      '/' +
      v +
      '。留意增加覆盖率时风险会向哪个方向变。'
  } else return null
  return (
    <div className="demo">
      <label>
        {label}　<b>{v}</b>
        <input type="range" min="1" max={max} value={v} onChange={(e) => set(+e.target.value)} />
      </label>
      <output>{explain}</output>
    </div>
  )
}
const sections = ['学习目标', '核心原理', '案例推演', '精准选读', '独立练习', '项目考核']
function Lesson({ c }) {
  const { chapter: a, block: b, extra: x, p, id, i, labs } = c,
    group = list(p),
    k = group.indexOf(c),
    prev = group[k - 1],
    next = group[k + 1],
    last = i === c.blocks.length - 1
  const [pos] = useState(() => read(id) || {})
  const [done, setDone] = useState(!!pos.done),
    [msg, setMsg] = useState(''),
    [num, setNum] = useState(''),
    [test, setTest] = useState('')
  const [active, mark] = useState(pos.part || 0)
  const challenge = labs ? labs[i][0] : a[10]
  const rules = labs
    ? [labs[i][1], ...(last ? [...a[11], ...c.criteria] : [])]
    : [...a[11], ...c.criteria, c.check]
  const need = [c.gate, c.need, c.input].filter(Boolean)
  const brief = [
    '请检查我的独立作答。先指出第一个可定位的错误、原因和最小验证方法，不代写核心实现。区分推断与实测。',
    projects[p][1] + ' ' + id + ' ' + c.heading,
    c.stage,
    challenge,
    ...need,
    ...(labs && last ? [a[10]] : []),
    ...rules,
    '我的作答（自行附上可分享的内容）',
  ].join('\n')
  useLayoutEffect(() => {
    document.title = c.heading + ' · Project Hub'
    write('recent' + p, id)
    const topGap = () => (innerWidth <= 920 ? 145 : 100)
    const nodes = Array.from(document.querySelectorAll('section'))
    const record = () => {
      let part = 0
      nodes.forEach((el, j) => {
        if (el.getBoundingClientRect().top <= topGap() + 6) part = j
      })
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) part = 5
      mark(part)
      write(id, {
        ...read(id),
        part,
        offset: Math.max(0, topGap() - nodes[part].getBoundingClientRect().top),
        top: scrollY < 90,
        end: innerHeight + scrollY >= document.documentElement.scrollHeight - 2,
      })
    }
    if (pos.end) scrollTo(0, document.body.scrollHeight)
    else if (pos.top || (!pos.part && !pos.offset)) scrollTo(0, 0)
    else scrollTo(0, nodes[pos.part].getBoundingClientRect().top + scrollY - topGap() + (pos.offset || 0))
    let timer
    const change = () => {
      clearTimeout(timer)
      timer = setTimeout(record, 90)
    }
    window.addEventListener('scroll', change)
    window.addEventListener('pagehide', record)
    return () => {
      clearTimeout(timer)
      record()
      window.removeEventListener('scroll', change)
      window.removeEventListener('pagehide', record)
    }
  }, [])
  useEffect(() => {
    const el = document.querySelector('aside button[aria-current=true]')
    if (el && innerWidth <= 920) el.parentElement.scrollLeft = el.offsetLeft - 90
  }, [active])
  const jump = (j) => {
    mark(j)
    document.getElementById('s' + j).scrollIntoView()
  }
  return (
    <main className={'reading p' + p}>
      <aside>
        <a href={route(p)}>
          <Icon name="book" />
          {projects[p][1]}
        </a>
        <small>
          {k + 1} / {group.length}　{c.stage}
        </small>
        {sections.map((s, j) => (
          <button key={s} aria-current={active === j} onClick={() => jump(j)}>
            <span className="mark" />
            {s}
          </button>
        ))}
      </aside>
      <article>
        <section id="s0">
          <small>
            {id}　/　{c.stage}
          </small>
          <h1>{c.heading}</h1>
          <div className="lead">
            <b>
              <Icon name="lab" />
              本课目标
            </b>
            <p>{challenge}</p>
          </div>
          <p>{labs ? c.title + '。' + a[9] : a[9]}</p>
          <h3>开始之前</h3>
          <p>{a[0]}</p>
          <p>{a[1]}</p>
        </section>
        <section id="s1">
          <h2>核心原理</h2>
          {(!labs || i === 0) && (
            <>
              <h3>{a[2]}</h3>
              <p>{a[3]}</p>
            </>
          )}
          {(!labs || i > 0) && (
            <>
              <h3>{a[4]}</h3>
              <p>{a[5]}</p>
            </>
          )}
          {!labs && <h3>{b[0]}</h3>}
          <Text s={b[1]} />
          {id === 'E1-1' && (
            <table>
              <caption>三灯编码与观察 1?0 对照</caption>
              <thead>
                <tr>
                  <th>码</th>
                  <th>左</th>
                  <th>中</th>
                  <th>右</th>
                  <th>保留理由或冲突</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['A', 1, 0, 0, '已知位相同'],
                  ['B', 1, 1, 0, '已知位相同'],
                  ['C', 0, 1, 1, '首位已经冲突'],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((v, k) => (
                      <td key={k}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section id="s2">
          <h2>案例推演</h2>
          {(!labs || last) && (
            <>
              <p>{a[6]}</p>
              <pre>{a[7]}</pre>
            </>
          )}
          <Diagram unit={id} />
          <Text s={b[2]} />
          <Lab id={id} />
          <Text s={x[1]} />
          <div className="note">
            <b>容易忽略的条件</b>
            <p>{a[8]}</p>
          </div>
        </section>
        <section id="s3" className="resource">
          <h2>精准选读</h2>
          <p>{x[4]}</p>
          {x[5] === 'local' ? (
            <button onClick={() => jump(1)}>重读本课原理</button>
          ) : (
            <a className="outline" href={x[5]} target="_blank" rel="noreferrer">
              打开指定位置
            </a>
          )}
        </section>
        <section id="s4">
          <h2>独立练习</h2>
          {last && (
            <>
              <p>{a[12][0]}</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setTest(Number(num) === a[12][1] ? '数值正确，请再解释理由。' : '再检查一次。' + a[12][2])
                }}
              >
                <input
                  aria-label="计算结果"
                  placeholder="输入数值"
                  type="number"
                  step="any"
                  required
                  value={num}
                  onChange={(e) => {
                    setNum(e.target.value)
                    setTest('')
                  }}
                />
                <button>核对</button>
              </form>
              <output>{test}</output>
              <details>
                <summary>查看推导</summary>
                <p>
                  {c.math}　结果为 {a[12][1]}。
                </p>
              </details>
            </>
          )}
          {[[b[3], b[4]], [x[2], x[3]], c.transfer].filter(Boolean).map(([q, r], j) => (
            <div key={j}>
              <h3>{['应用', '换个条件', '迁移'][j]}</h3>
              <p>{q}</p>
              <details>
                <summary>查看解析</summary>
                <p>{r}</p>
              </details>
            </div>
          ))}
        </section>
        <section id="s5">
          <h2>
            <Icon name="lab" />
            项目考核
          </h2>
          <div className="task">
            <strong>{challenge}</strong>
          </div>
          <h3>条件与材料</h3>
          {id === 'L03' && (
            <p>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.tensorflow.org/tutorials/images/classification#:~:text=flower_photos"
              >
                考核材料 · TensorFlow 图像分类
              </a>
              　只看 flower_photos 数据介绍和目录示例，约 3 分钟，跳过下载和训练。
            </p>
          )}
          {need.map((t) => (
            <Text s={t} key={t} />
          ))}
          {labs && last && <p>阶段交付　{a[10]}</p>}
          <details>
            <summary>验收标准与自查</summary>
            <ul>
              {id === 'L04' && <li>四行样本总数 4，平均 20。再试仅含空行的文件，确认没有除以零。</li>}
              {rules.map((r, j) => (
                <li key={j}>{r}</li>
              ))}
            </ul>
            {labs && last && <p>{c.check}</p>}
          </details>
          <details id="copy">
            <summary>查看可分享的题目与背景</summary>
            <pre>{brief}</pre>
          </details>
          <button
            className="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(brief)
                setMsg('已复制，请自行附上可分享的作答。')
              } catch {
                document.getElementById('copy').open = true
                setMsg('请手动复制上方文字。')
              }
            }}
          >
            复制考核题给 ChatGPT
          </button>
          <output role="status">{msg}</output>
          <label className="read">
            <input
              type="checkbox"
              checked={done}
              onChange={() => {
                write(id, { ...read(id), done: !done })
                setDone(!done)
              }}
            />{' '}
            本课已读，仅标记阅读进度
          </label>
        </section>
        <nav>
          {prev && <a href={href(prev)}>上一课　{prev.id}</a>}
          {next ? <a href={href(next)}>下一课　{next.id}</a> : <a href={route(p)}>回到课程目录</a>}
        </nav>
      </article>
    </main>
  )
}
function App() {
  const [path, go] = useState(location.hash)
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const update = () => go(location.hash)
    addEventListener('hashchange', update)
    return () => removeEventListener('hashchange', update)
  }, [])
  const [, slug, id] = path.split('/'),
    p = projects.findIndex((a) => a[0] === slug),
    c = courses.find((u) => u.p === p && u.id === id)
  useLayoutEffect(() => {
    if (!c) {
      scrollTo(0, 0)
      document.title = 'Project Hub · 工程研习室'
    }
    if (failed) document.body.classList.add('volatile')
  }, [path])
  return (
    <>
      <header>
        <div>
          <a href="#/" className="brand">
            <svg width="34" viewBox="0 0 34 34" aria-hidden="true">
              <rect width="34" height="34" rx="10" fill="#096858" />
              <path d="M7 12l10-5 10 5-10 5Z" fill="#aff1d9" />
              <path
                d="M7 17l10 5 10-5M7 22l10 5 10-5"
                fill="none"
                stroke="white"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            Project Hub
          </a>
          {c && (
            <a href={route(p)}>
              <Icon name="list" />
              课程目录
            </a>
          )}
          {p >= 0 ? <a href="#/">全部项目</a> : <span className="headnote">工程研习室</span>}
        </div>
      </header>
      <div className="warn">浏览器存储不可用，离开后可能丢失进度。</div>
      {c ? <Lesson key={c.id} c={c} /> : p >= 0 ? <Index p={p} /> : <Home />}
      <footer>阅读位置仅保存在此浏览器。换设备或清除站点数据后不会同步。项目文件由你在本机使用。</footer>
    </>
  )
}
createRoot(document.querySelector('#root')).render(<App />)
