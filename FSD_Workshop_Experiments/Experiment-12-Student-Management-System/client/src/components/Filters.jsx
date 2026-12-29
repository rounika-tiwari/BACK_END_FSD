import { COURSES } from '../courses.js';

function Filters({ search, course, onSearch, onCourse }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search by name, roll number or email"
        aria-label="Search students"
        value={search}
        onChange={e => onSearch(e.target.value)}
      />
      <select aria-label="Filter by course" value={course} onChange={e => onCourse(e.target.value)}>
        <option value="">All courses</option>
        {COURSES.map(c => <option key={c}>{c}</option>)}
      </select>
    </div>
  );
}

export default Filters;
