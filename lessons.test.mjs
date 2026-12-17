import test from 'node:test'
import assert from 'node:assert/strict'
import units from './src/units.json' with {type:'json'}
import cases from './src/cases.json' with {type:'json'}
const guides=Object.fromEntries(units.map(u=>[u.key,u]))
const course=Object.fromEntries(units.map(u=>[u.key,u.chapter]))
test('40 课与阅读资料对应',()=>{
 for(const u of units)u.blocks.forEach((_,i)=>{
 const key=u.labs?'E'+u.key.slice(-1)+'-'+(i+1):u.key
 assert.ok(cases[key].slice(1,5).every(Boolean))
 assert.ok(cases[key][5]==='local'||cases[key][5].startsWith('https://'))
 })
})
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length
const len = (n, k, s, p = 0) => Math.floor((n + 2 * p - k) / s) + 1
const rises = (v) => v.filter((x, i) => x === 1 && (v[i - 1] ?? 0) === 0).length
const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-8)
const keys = Object.keys(course)
const nums = [
  Math.ceil(100 / 30),
  8 - 3,
  600 - 480,
  mean([3, 9]),
  8 + 1,
  (4 - 1) * (6 - 2),
  1 * 6 * 6,
  len(10, 3, 2),
  8,
  mean([2, 2, 2, 6]),
  (15 / 20) * 100,
  (0.9 - 0.5) / 0.2,
  4 - 2 - 1,
  60 + 60 - 20,
  (48 / 16) * (64 / 16),
  500 * 0.3,
  7 - 4 - 1,
  3 * 3,
  ['COM'].length,
  1 << 3,
  (4 - 1) * 4,
  2e6 * 0.001,
  rises([1, 1, 0, 1, 0, 1, 1]),
  mean([0, 0, 12, 12]),
  30 / 0.25,
  47 - 50,
  3 * 5 * 3,
  3 ** 4,
  (6 / 40) * 100,
  (4 / 20) * 100,
  (3 / 4) * 100,
  Math.ceil(0.95 * 40),
]
test('正式单元与逐课练习一一对应，核算原有数值题', () => {
  assert.equal(keys.length, 32)
  assert.deepEqual(Object.keys(guides), keys)
  const questions = new Set()
  for (const [i, key] of keys.entries()) {
    const g = guides[key]
    assert.ok(g.check && g.math && g.need)
    if (key.startsWith('阶段')) {
      assert.equal(g.labs.length, g.blocks.length)
    }
    close(course[key][12][1], nums[i])
    for (const [t, main, application, q, a] of g.blocks) {
      assert.ok(t && main && application && q && a)
      assert.ok(!main.includes('\\n') && !application.includes('\\n'))
      questions.add(q)
    }
  }
  assert.equal(questions.size, 40)
})
test('自学 AI · 逐项复算形状、损失、分类、框、注意力及变式', () => {
  assert.equal(4 * (30 - 5), 100)
  assert.deepEqual([5 - 2, 2 - 1], [3, 1])
  assert.deepEqual([10, 30, 200].reverse(), [200, 30, 10])
  assert.equal(4 * (3 + 1), 16)
  const loss = (w) => (2 * w - 6) ** 2
  close((loss(1.00001) - loss(0.99999)) / 0.00002, -16)
  close(loss(1.1), 14.44)
  assert.deepEqual(
    [len(9, 3, 2, 1), len(11, 3, 2, 1), len(5, 2, 2), len(6, 2, 2), 4 * (3 * 3 * 3 + 1)],
    [5, 6, 2, 3, 112],
  )
  assert.deepEqual(
    [3, 7].map((x) => x + 2),
    [5, 9],
  )
  const losses = [0.5, 0.25, 1].map((p) => -Math.log(p))
  close(mean(losses), Math.LN2)
  close(mean([mean(losses.slice(0, 2)), 0]), 0.75 * Math.LN2)
  const conf = [
    [18, 2],
    [5, 5],
  ]
  close((conf[0][0] + conf[1][1]) / conf.flat().reduce((a, b) => a + b), 23 / 30)
  close(conf[1][1] / (conf[0][1] + conf[1][1]), 5 / 7)
  close(conf[1][1] / (conf[1][0] + conf[1][1]), 0.5)
  const a = [1, 0.999],
    b = [0.999, 1]
  assert.ok(a.every((x, i) => Math.abs(x - b[i]) <= 0.002))
  assert.notEqual(a.indexOf(Math.max(...a)), b.indexOf(Math.max(...b)))
  const intersection = (6 - 2) * 4
  close(intersection / (6 * 4 * 2 - intersection), 0.5)
  const part = Math.exp(Math.log(3))
  close((8 + 4 * part) / (1 + part), 5)
  assert.equal((10 / (1 + Math.exp(-Math.sqrt(2)))).toFixed(2), '8.04')
  assert.deepEqual(
    [50, 80, 170, 200].map((x, i) => (x - (i % 2 ? 40 : 0)) / 0.5),
    [100, 80, 340, 320],
  )
  const matches = new Set(['a', 'a', 'b', null].filter(Boolean)).size
  assert.deepEqual([matches, 4 - matches, 3 - matches], [2, 2, 1])
})
test('CT107D · 纸面模型复算，不代表实板', () => {
  const updated = (0xad & ~(1 << 3)) | (1 << 1)
  assert.deepEqual([updated, updated ^ 0xad], [0xa7, 10])
  const seq = [1, 0, 1, 0, 0, 0, 0, 1, 1, 1],
    changes = []
  let prev = 1
  seq.forEach((x, i) => {
    if (i >= 2 && x !== prev && seq[i - 1] === x && seq[i - 2] === x) {
      changes.push(i * 2)
      prev = x
    }
  })
  assert.deepEqual(changes, [10, 18])
  assert.deepEqual(
    [2, 5].map((ms) => 65536 - (ms * 12e6) / 12 / 1000),
    [0xf830, 0xec78],
  )
  assert.equal(5 * 40 * 2, 400)
  assert.deepEqual(
    Array.from({ length: 301 }, (_, n) => n).filter((n) => (250 + n) % 256 === 9),
    [15, 271],
  )
  for (const n of [2, 4]) {
    const w = Array(n).fill(0)
    const out = Array.from({ length: 4 }, () => {
      w.shift()
      w.push(20)
      return mean(w)
    })
    assert.deepEqual(out, n === 2 ? [10, 20, 20, 20] : [5, 10, 15, 20])
  }
  close(37 / 0.4, 92.5)
  assert.ok(40 * 25 * 10 > 9600)
  const v = [98, 100, 102]
  assert.deepEqual(
    [mean(v), Math.max(...v) - Math.min(...v), Math.max(...v.map((n) => Math.abs(n - 100)))],
    [100, 4, 2],
  )
})
test('EdgeGuard · 只核算教学样例，不实现独立研究程序', () => {
  close(mean([12 / (12 + 2 + 4), 1, 0.5]), 13 / 18)
  assert.deepEqual(
    [1, 0, 1, 0].slice(0, 3).filter((n) => !n),
    [0],
  )
  close(1 - mean([1, 0]), 0.5)
  close(1 - mean([1, 0, 1]), 1 / 3)
  close(Math.abs(mean([1, 0]) - 0.8), 0.3)
  close(mean([1, 0].map((x) => (x - 0.8) ** 2)), 0.34)
  assert.equal(4 + 1 + 2, 7)
  close((7 - 11) / 100, -0.04)
  close(8 / 1000, 0.008)
  close(mean([1, 2 / 4]), 0.75)
  close((1 + 2) / (1 + 4), 0.6)
  assert.equal(73 - 64, 9)
  assert.deepEqual(
    [
      [58, 4, 83],
      [40, 6, 86],
      [55, 3, 72],
    ].map(([p, r, c]) => p <= 60 && r <= 5 && c >= 80),
    [true, false, false],
  )
})
