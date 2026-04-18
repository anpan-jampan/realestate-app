import { useState, useEffect, useCallback } from 'react'
import Header from '../components/Header'
import PropertyForm from '../components/PropertyForm'
import { getProperties, createProperty, updateProperty, deleteProperty } from '../lib/properties'

export default function PropertiesPage() {
  const [properties, setProperties]       = useState([])
  const [fetchLoading, setFetchLoading]   = useState(true)
  const [saveLoading, setSaveLoading]     = useState(false)
  const [fetchError, setFetchError]       = useState('')
  const [showForm, setShowForm]           = useState(false)
  // null なら新規登録、物件オブジェクトなら編集
  const [editingProperty, setEditingProperty] = useState(null)

  // 物件一覧をSupabaseから取得
  const fetchProperties = useCallback(async () => {
    setFetchLoading(true)
    setFetchError('')
    const { data, error } = await getProperties()
    if (error) {
      setFetchError('物件の取得に失敗しました')
    } else {
      setProperties(data)
    }
    setFetchLoading(false)
  }, [])

  useEffect(() => {
    fetchProperties()
  }, [fetchProperties])

  // 新規登録フォームを開く
  const handleOpenCreate = () => {
    setEditingProperty(null)
    setShowForm(true)
  }

  // 編集フォームを開く
  const handleOpenEdit = (property) => {
    setEditingProperty(property)
    setShowForm(true)
  }

  // フォームを閉じる
  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProperty(null)
  }

  // 登録または更新を実行
  const handleSave = async (formData) => {
    setSaveLoading(true)
    let result

    if (editingProperty) {
      // 既存物件の更新
      result = await updateProperty(editingProperty.id, formData)
      if (!result.error) {
        // 更新成功: ローカルの配列も更新してリクエストを節約
        setProperties((prev) =>
          prev.map((p) => (p.id === editingProperty.id ? result.data : p))
        )
        handleCloseForm()
      }
    } else {
      // 新規物件の登録
      result = await createProperty(formData)
      if (!result.error) {
        // 先頭に追加（created_at 降順に合わせる）
        setProperties((prev) => [result.data, ...prev])
        handleCloseForm()
      }
    }

    setSaveLoading(false)
    return result
  }

  // 削除を実行（確認ダイアログ付き）
  const handleDelete = async (property) => {
    if (!window.confirm(`「${property.name}」を削除しますか？`)) return

    const { error } = await deleteProperty(property.id)
    if (error) {
      alert('削除に失敗しました: ' + error.message)
    } else {
      setProperties((prev) => prev.filter((p) => p.id !== property.id))
    }
  }

  return (
    <>
      <Header />
      <main className="main-content">
        <div className="page-header">
          <h2 className="page-title">物件一覧</h2>
          <button className="btn-add" onClick={handleOpenCreate}>
            ＋ 新規登録
          </button>
        </div>

        {/* ローディング表示 */}
        {fetchLoading && <p className="status-message">読み込み中...</p>}

        {/* エラー表示 */}
        {fetchError && <p className="error-message">{fetchError}</p>}

        {/* 物件が0件の場合の案内 */}
        {!fetchLoading && !fetchError && properties.length === 0 && (
          <div className="empty-state">
            <p>登録されている物件はありません。</p>
            <button className="btn-primary" style={{ width: 'auto', padding: '10px 24px' }} onClick={handleOpenCreate}>
              最初の物件を登録する
            </button>
          </div>
        )}

        {/* 物件カード一覧 */}
        {properties.length > 0 && (
          <div className="properties-grid">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* 登録・編集モーダル */}
      {showForm && (
        <PropertyForm
          property={editingProperty}
          onSave={handleSave}
          onClose={handleCloseForm}
          loading={saveLoading}
        />
      )}
    </>
  )
}

function PropertyCard({ property, onEdit, onDelete }) {
  return (
    <div className="property-card">
      <div className="property-info">
        <h3 className="property-name">{property.name}</h3>
        <p className="property-area">📍 {property.area}</p>
        <p className="property-rooms">🚪 {property.layout}</p>
        <p className="property-rent">
          月額 <span className="rent-amount">¥{property.rent.toLocaleString()}</span>
        </p>
      </div>
      <div className="card-actions">
        <button className="btn-edit" onClick={() => onEdit(property)}>編集</button>
        <button className="btn-delete" onClick={() => onDelete(property)}>削除</button>
      </div>
    </div>
  )
}
