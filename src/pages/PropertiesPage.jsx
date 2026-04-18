import Header from '../components/Header'

// 表示確認用のダミー物件データ
const DUMMY_PROPERTIES = [
  { id: 1, name: 'パークヒルズ渋谷', rent: 180000, area: '東京都渋谷区', rooms: '2LDK', imageUrl: 'https://placehold.co/400x200?text=Property' },
  { id: 2, name: 'グランドール新宿', rent: 150000, area: '東京都新宿区', rooms: '1LDK', imageUrl: 'https://placehold.co/400x200?text=Property' },
  { id: 3, name: 'サニーコート池袋', rent: 95000, area: '東京都豊島区', rooms: '1K', imageUrl: 'https://placehold.co/400x200?text=Property' },
  { id: 4, name: 'リバーサイド品川', rent: 220000, area: '東京都品川区', rooms: '3LDK', imageUrl: 'https://placehold.co/400x200?text=Property' },
  { id: 5, name: 'コスモ横浜中央', rent: 120000, area: '神奈川県横浜市', rooms: '2K', imageUrl: 'https://placehold.co/400x200?text=Property' },
  { id: 6, name: 'エルム大阪梅田', rent: 110000, area: '大阪府大阪市北区', rooms: '1LDK', imageUrl: 'https://placehold.co/400x200?text=Property' },
]

export default function PropertiesPage() {
  return (
    <>
      <Header />
      <main className="main-content">
        <h2 className="page-title">物件一覧</h2>
        <div className="properties-grid">
          {DUMMY_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>
    </>
  )
}

function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <img src={property.imageUrl} alt={property.name} className="property-image" />
      <div className="property-info">
        <h3 className="property-name">{property.name}</h3>
        <p className="property-area">📍 {property.area}</p>
        <p className="property-rooms">🚪 {property.rooms}</p>
        <p className="property-rent">
          月額 <span className="rent-amount">¥{property.rent.toLocaleString()}</span>
        </p>
      </div>
    </div>
  )
}
