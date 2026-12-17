import React from 'react'
export function Diagram({ unit }) {
  let title = '',
    caption = '',
    plot
  const axis = '#526570',
    green = '#167363',
    blue = '#385fb3'
  if (unit === 'L08') {
    title = '沿 7 格输入滑动一个宽 3 的卷积核'
    caption = '三行代表三次落点。步幅 2 让相邻窗口共用一格。最后一次已经用到下标 6。'
    plot = (
      <>
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i}>
            <text x={72 + i * 37} y="20">
              {i}
            </text>
            {[0, 2, 4].map((start, j) => (
              <rect
                key={j}
                x={55 + i * 37}
                y={31 + 36 * j}
                width="34"
                height="28"
                rx="3"
                fill={i >= start && i < start + 3 ? green : '#dfebec'}
              />
            ))}
          </g>
        ))}
        {[0, 2, 4].map((n, i) => (
          <text key={n} x="25" y={50 + i * 36}>
            起 {n}
          </text>
        ))}
      </>
    )
  } else if (unit === 'L14') {
    title = '两只检测框的重叠区域'
    caption = '两个 6 × 4 的框水平错开 2 格。中间 4 × 4 属于双方，并集只计一次。'
    plot = (
      <>
        <rect x="44" y="22" width="168" height="112" stroke={green} strokeWidth="2" fill="#16736318" />
        <rect
          x="100"
          y="22"
          width="168"
          height="112"
          stroke={blue}
          strokeWidth="2"
          strokeDasharray="5 3"
          fill="#385fb31a"
        />
        <text x="72" y="83">
          A
        </text>
        <text x="156" y="83">
          交集 16
        </text>
        <text x="240" y="83">
          B
        </text>
        {[0, 2, 6, 8].map((i) => (
          <text key={i} x={44 + 28 * i} y="16">
            {i}
          </text>
        ))}
      </>
    )
  } else if (unit === 'U2') {
    title = '一次按键的原始采样与稳定态'
    caption = '每 5 ms 读一次。10、15、20 ms 连续为低，到 20 ms 才确认按下。35 ms 确认释放。'
    const wave = (v, top, color) => (
      <g stroke={color} fill={color}>
        <path
          d={
            'M64 ' +
            top +
            v
              .slice(1)
              .map((n, i) => ' H' + (64 + 34 * (i + 1)) + ' V' + (top + 22 * (1 - n)))
              .join('')
          }
          strokeWidth="2"
          fill="none"
        />
        {v.map((n, i) => (
          <circle key={i} cx={64 + 34 * i} cy={top + 22 * (1 - n)} r="3" />
        ))}
      </g>
    )
    plot = (
      <>
        <text x="26" y="34">
          原始
        </text>
        <text x="26" y="89">
          稳定
        </text>
        <text x="26" y="133">
          ms
        </text>
        {[0, 5, 10, 15, 20, 25, 30, 35].map((n, j) => (
          <g key={n}>
            <path
              d={'M' + (64 + 34 * j) + ' 10v103'}
              stroke={n === 20 || n === 35 ? axis : '#dae5e8'}
              strokeDasharray="3 3"
            />
            <text x={64 + 34 * j} y="133">
              {n}
            </text>
          </g>
        ))}
        {wave([1, 1, 0, 0, 0, 1, 1, 1], 18, blue)}
        {wave([1, 1, 1, 1, 0, 0, 0, 1], 72, green)}
      </>
    )
  } else if (unit === 'U5') {
    title = '输入突然从 0 跳到 8，四点平均逐步跟随'
    caption =
      '蓝色虚线是原始读数，绿色实线是四点平均。每 20 ms 输入一次，从第一个新样本到完全跟上相隔 60 ms。'
    plot = (
      <>
        <path stroke={axis} fill="none" d="M36 10V120H307" />
        <path d="M36 120H68V24H300" stroke={blue} strokeDasharray="5 4" strokeWidth="2" fill="none" />
        <path d="M36 120H68V96H136V72H204V48H272V24H300" stroke={green} strokeWidth="3" fill="none" />
        {[0, 20, 40, 60].map((t, i) => (
          <g key={t}>
            <text x={68 + 68 * i} y="140">
              {t}
            </text>
            <text x={84 + 68 * i} y={89 - 24 * i}>
              {2 + i * 2}
            </text>
          </g>
        ))}
        <text x="22" y="29">
          8
        </text>
        <text x="307" y="140">
          ms
        </text>
      </>
    )
  } else return null
  return (
    <figure className="teachingFigure">
      <b>{title}</b>
      <svg
        viewBox="0 0 324 150"
        role="img"
        aria-label={title}
        textAnchor="middle"
        fontSize="13"
        fill="#263e48"
      >
        {plot}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
