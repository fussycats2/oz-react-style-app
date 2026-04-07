export default function Card() {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 카드 1 */}
          <div className="bg-white shadow-lg rounded-xl p-4">
            <h2 className="text-lg font-bold mb-2">카드 1</h2>
            <p className="text-gray-600 mb-4">첫 번째 카드입니다.</p>
            <button className="bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded">
              버튼
            </button>
          </div>
  
          {/* 카드 2 */}
          <div className="bg-white shadow-lg rounded-xl p-4">
            <h2 className="text-lg font-bold mb-2">카드 2</h2>
            <p className="text-gray-600 mb-4">두 번째 카드입니다.</p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">
              버튼
            </button>
          </div>
  
          {/* 카드 3 */}
          <div className="bg-white shadow-lg rounded-xl p-4">
            <h2 className="text-lg font-bold mb-2">카드 3</h2>
            <p className="text-gray-600 mb-4">세 번째 카드입니다.</p>
            <button className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded">
              버튼
            </button>
          </div>
  
        </div>
      </div>
    );
  }