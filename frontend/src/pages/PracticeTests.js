const PracticeTests = () => {
  const tests = [
    { id: 1, title: 'Math Practice Test 1' },
    { id: 2, title: 'Science Practice Test 1' },
    { id: 3, title: 'English Practice Test 1' },
    { id: 4, title: 'History Practice Test 1'},
    { id: 5, title: 'Computer Science Practice Test 1'},
  ]

  return (
    <div className="practice-tests-page">
      <h2>Practice Tests</h2>

      <div className="test-list">
        {tests.map(test => (
          <div key={test.id} className="test-card">
            <h4>{test.title}</h4>
            <button>Start</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PracticeTests
