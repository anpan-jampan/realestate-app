import { useState } from 'react'

// 間取りの選択肢
const LAYOUT_OPTIONS = ['1R', '1K', '1DK', '1LDK', '2K', '2DK', '2LDK', '3LDK', '4LDK以上']

// property が null なら新規登録、値があれば編集モード
export default function PropertyForm({ property, onSave, onClose, loading }) {
  const [form, setForm] = useState({
    name:   property?.name   ?? '',
    rent:   property?.rent   ?? '',
    area:   property?.area   ?? '',
    layout: property?.layout ?? '1K',
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // 家賃の最低チェック
    if (Number(form.rent) <= 0) {
      setError('家賃は1円以上で入力してください')
      return
    }

    const result = await onSave(form)
    if (result?.error) {
      setError('保存に失敗しました: ' + result.error.message)
    }
  }

  const isEdit = Boolean(property)

  return (
    // モーダル背景クリックで閉じる
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{isEdit ? '物件を編集' : '物件を新規登録'}</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">物件名</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="例：パークヒルズ渋谷"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="rent">家賃（円）</label>
            <input
              id="rent"
              name="rent"
              type="number"
              value={form.rent}
              onChange={handleChange}
              placeholder="例：150000"
              min="1"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="area">エリア名</label>
            <input
              id="area"
              name="area"
              type="text"
              value={form.area}
              onChange={handleChange}
              placeholder="例：東京都渋谷区"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="layout">間取り</label>
            <select
              id="layout"
              name="layout"
              value={form.layout}
              onChange={handleChange}
              className="form-select"
            >
              {LAYOUT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          {error && <p className="error-message">{error}</p>}
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              キャンセル
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '保存中...' : (isEdit ? '更新する' : '登録する')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
