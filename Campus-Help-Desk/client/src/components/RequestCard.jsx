import { STATUSES } from '../options.js';

const formatDate = value =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function RequestCard({ request, onStatus, onEdit, onDelete }) {
  const statusClass = request.status.toLowerCase().replace(' ', '-');
  const isPressing = request.priority === 'High' || request.priority === 'Urgent';

  return (
    <li className={`request ${statusClass}`}>
      <div className="request-top">
        <strong>{request.category}</strong>
        <span className={isPressing ? 'pressing' : ''}>{request.priority} priority</span>
      </div>
      <p>{request.problemDescription}</p>
      <small>{request.studentName}, {request.email}, {formatDate(request.createdAt)}</small>
      <div className="request-actions">
        <select
          aria-label={`Status of ${request.studentName}'s request`}
          value={request.status}
          onChange={e => onStatus(request, e.target.value)}
        >
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <button className="plain" onClick={() => onEdit(request)}>Edit</button>
        <button className="plain danger" onClick={() => onDelete(request)}>Delete</button>
      </div>
    </li>
  );
}

export default RequestCard;
