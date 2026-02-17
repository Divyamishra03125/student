import React from 'react';

function avatarDataURI(name, size = 96) {
  const initials = (name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '?';

  const bg = stringToColor(name || '');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>
    <rect width='100%' height='100%' rx='999' fill='${bg}'/>
    <text x='50%' y='50%' font-family='Segoe UI, Roboto, Arial' font-size='${Math.round(size/2.8)}' fill='#fff' dominant-baseline='middle' text-anchor='middle'>${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function stringToColor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = str.charCodeAt(i) + ((h << 5) - h);
  }
  const hue = Math.abs(h) % 360;
  return `hsl(${hue} 60% 45%)`;
}

export default function StudentProfile({ student, onBack, onEdit, onDelete }) {
  if (!student) return null;

  return (
    <div className="card profile-card">
      <div className="profile-header">
        <div className="profile-avatar">
          <img src={avatarDataURI(student.name, 128)} alt="avatar" />
        </div>
        <div className="profile-meta">
          <h1 className="profile-name">{student.name}</h1>
          <div className="profile-email">{student.email}</div>
          <div className="profile-id">ID: {student.id}</div>
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn-edit" onClick={() => onEdit && onEdit(student)}>Edit Student</button>
        <button className="btn-delete" onClick={() => onDelete && onDelete(student)}>Delete Student</button>
        <button className="secondary" onClick={onBack}>Back to Students</button>
      </div>
    </div>
  );
}
