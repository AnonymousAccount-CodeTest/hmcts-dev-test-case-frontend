import { useState } from 'react'
import TaskSummary from './TaskSummary.jsx'

function ViewTaskContent() {
  return (
    <main class="govuk-main-wrapper app-main-class" id="main-content">
      <div class="govuk-form-group">
      <h1 class="govuk-label-wrapper">
        <label class="govuk-label govuk-label--l" for="event-name">
          Search for a Task
        </label>
      </h1>
      <p class="govuk-body">Search for a task by ID:</p>
      <Searcher />
    </div>
    </main>
  )
}

function Searcher() {
  const [searchValue, setSearchValue] = useState("")
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  async function taskSearch(id) {
  const response = await fetch(`http://localhost:4000/getTask?id=${id}`)
  const result = await response.json()
  if (response.ok) {
    setData(result)
    setError(null)
  } else {
    setData(null)
    setError(result)
  }
}
  return (
    <div>
      <input class="govuk-input" id="taskSearchBox" name="taskSearchBox"  title="taskSearchBox" alt="Searchbox to find a task" type="text" value={searchValue} onChange={(data) => setSearchValue(data.target.value)}/>
      <button title="taskSearchBoxButton" class="govuk-button" data-module="govuk-button" onClick={() => taskSearch(searchValue)}>
        Search
      </button>
      { 
        data ? (
          <TaskSummary data={data} />
        ) : error ? (<div class="govuk-body">
          <p>There were no tasks found with the ID: {searchValue}. Please try searching again.</p>
        </div>)
        : (<div></div>)
      }
    </div>
  )
}

export default ViewTaskContent