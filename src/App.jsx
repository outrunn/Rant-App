import { RecorderAudio } from './components/RecorderAudio';
import { RantList } from './components/RantList';
import { useRantsStorage } from './hooks/useLocalStorage';

function App() {
  const { rants, saveRant, deleteRant, clearRants } = useRantsStorage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Anonymous Rants</h1>
              <p className="text-gray-600 mt-1">Speak your mind freely and anonymously</p>
            </div>
            
            {rants.length > 0 && (
              <button
                onClick={clearRants}
                className="text-sm text-gray-500 hover:text-red-500 transition-colors flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L10 9.586 7.707 7.293a1 1 0 00-1.414 1.414L8.586 11l-2.293 2.293a1 1 0 101.414 1.414L10 12.414l2.293 2.293a1 1 0 001.414-1.414L11.414 11l2.293-2.293z" clipRule="evenodd" />
                </svg>
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Recording Section */}
          <RecorderAudio onSaveRant={saveRant} />
          
          {/* Rants List */}
          <RantList rants={rants} onDeleteRant={deleteRant} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500 text-sm">
            <p>Your rants are stored locally in your browser. No data is sent to any server.</p>
            <p className="mt-1">Ready for Supabase integration when you are.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;