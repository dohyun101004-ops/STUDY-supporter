import React, { useState } from 'react';

function App() {
  const [imageFile, setImageFile] = useState(null);
  const [studyStyle, setStudyStyle] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showResult, setShowResult] = useState(false); // 결과 화면 표시 여부 상태 추가

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setError('성적표 이미지를 업로드해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      
      reader.onloadend = async () => {
        const base64String = reader.result.split(',')[1];
        const mimeType = imageFile.type;

        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            imageBase64: base64String,
            mimeType: mimeType,
            studyStyle: studyStyle,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'API 요청 실패');
        }

        setResult(data.result);
        setShowResult(true);
        setLoading(false);
      };
    } catch (err) {
      console.error(err);
      setError(err.message);
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    setShowResult(false);
    setResult('');
    setImageFile(null);
    setStudyStyle('');
  };

  return (
    <div className="font-[Geist] bg-[#f9f9f9] text-[#1a1c1c] min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#1a1c1c]">
        <button className="material-symbols-outlined text-2xl">menu</button>
        <span className="font-[JetBrains_Mono] font-bold tracking-widest text-sm">
          GRADE ANALYSIS
        </span>
        <button className="material-symbols-outlined text-2xl">account_circle</button>
      </header>

      <main className="flex-1 pb-24">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mx-6 mt-6" role="alert">
            <strong className="font-bold">오류: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!showResult ? (
          <>
            <div className="px-6 py-8">
              <h1 className="text-2xl font-bold mb-8 relative inline-block">
                성적 및 학습 스타일 입력
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1a1c1c]"></span>
              </h1>

              <div className="border border-[#1a1c1c] bg-white p-6 mb-8 relative">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-sm tracking-widest text-[#4c4546]">성적표 업로드</h2>
                  <span className="material-symbols-outlined text-[#cfc4c5]">image</span>
                </div>
                
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange}
                  className="w-full text-sm text-[#4c4546] file:mr-4 file:py-2 file:px-4 file:border file:border-[#1a1c1c] file:text-sm file:font-semibold file:bg-white file:text-[#1a1c1c] hover:file:bg-[#f3f3f3]"
                />
                {imageFile && <p className="mt-2 text-sm text-green-600">선택된 파일: {imageFile.name}</p>}
              </div>

              <div className="border border-[#1a1c1c] bg-white p-6 mb-8 relative">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm tracking-widest text-[#4c4546]">평소 공부 스타일</h2>
                </div>
                
                <textarea
                  placeholder="본인의 공부 습관, 선호하는 학습 방식, 어려운 점 등을 자유롭게 적어주세요..."
                  className="w-full h-32 resize-none outline-none text-[#1a1c1c] placeholder:text-[#cfc4c5]"
                  value={studyStyle}
                  onChange={(e) => setStudyStyle(e.target.value)}
                ></textarea>
                <span className="material-symbols-outlined absolute bottom-6 right-6 text-4xl text-[#f3f3f3] pointer-events-none">
                  edit
                </span>
              </div>

              <button 
                onClick={handleSubmit} 
                disabled={loading}
                className={`w-full bg-[#1a1c1c] text-white py-6 px-4 flex items-center justify-center gap-2 hover:bg-[#2f3131] transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                <span className="font-bold tracking-wider text-lg">
                  {loading ? '분석 중...' : '결과 확인'}
                </span>
                {!loading && <span className="material-symbols-outlined">trending_up</span>}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="px-6 py-8">
              <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2">성적 분석 결과</h1>
                <div className="flex items-center gap-2 text-xs text-[#4c4546] font-[JetBrains_Mono]">
                  <span className="material-symbols-outlined text-[16px]">history</span>
                  <span>ANALYSIS ID: #2024-001</span>
                </div>
              </div>

              <div className="border-t border-[#1a1c1c] pt-8">
                <div className="border border-[#1a1c1c] bg-white">
                  
                  <div className="p-6 border-b border-[#1a1c1c]">
                     <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm tracking-widest text-[#4c4546]">AI 종합 리포트</h2>
                        <span className="material-symbols-outlined">bar_chart</span>
                      </div>
                      
                      <pre className="whitespace-pre-wrap text-sm leading-relaxed text-[#1a1c1c] font-[Geist]">
                        {result}
                      </pre>
                  </div>
                  
                  <div className="p-6 bg-[#1a1c1c] text-white flex justify-center">
                    <button 
                      onClick={handleGoBack}
                      className="border border-white py-3 px-6 text-sm tracking-widest font-bold hover:bg-white hover:text-[#1a1c1c] transition-colors"
                    >
                      다시 분석하기
                    </button>
                  </div>

                </div>
              </div>
              
              <div className="flex justify-center mt-12 mb-8">
                <span className="material-symbols-outlined text-[#cfc4c5]">
                  edit
                </span>
              </div>
            </div>
          </>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 w-full bg-[#f9f9f9] border-t border-[#1a1c1c] flex">
        <button 
          onClick={handleGoBack}
          className={`flex-1 py-4 flex flex-col items-center gap-1 ${!showResult ? 'bg-[#1a1c1c] text-white' : 'text-[#1a1c1c]'}`}
        >
          <span className="material-symbols-outlined text-[20px]">
            edit_document
          </span>
          <span className="text-[10px] tracking-widest font-bold">INPUT</span>
        </button>
        <button 
           className={`flex-1 py-4 flex flex-col items-center gap-1 ${showResult ? 'bg-[#1a1c1c] text-white' : 'text-[#1a1c1c]'}`}
        >
          <span className="material-symbols-outlined text-[20px]">
            analytics
          </span>
          <span className="text-[10px] tracking-widest font-bold">ANALYSIS</span>
        </button>
        <button className="flex-1 py-4 flex flex-col items-center gap-1 text-[#1a1c1c]">
          <span className="material-symbols-outlined text-[20px]">
            menu_book
          </span>
          <span className="text-[10px] tracking-widest font-bold">METHODS</span>
        </button>
        <button className="flex-1 py-4 flex flex-col items-center gap-1 text-[#1a1c1c]">
          <span className="material-symbols-outlined text-[20px]">
            person
          </span>
          <span className="text-[10px] tracking-widest font-bold">PROFILE</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
