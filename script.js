const STATUSES = ['Backlog', 'To Do', 'Doing', 'Review', 'Done'];

const MEMBER_NAMES = {
  A: 'TV A (FE)',
  B: 'TV B (BE)',
  C: 'TV C (DB/Test)',
  D: 'TV D (PM/PO)'
};

const DEFAULT_TASKS = [
  {
    id: 'QLHT-01',
    title: 'Khởi tạo CSDL & dữ liệu mẫu cho hệ thống học tập',
    label: 'DB',
    member: 'C',
    priority: 'High',
    milestone: 'Sprint 1',
    status: 'Done',
    deadline: '2026-12-05'
  },
  {
    id: 'QLHT-02',
    title: 'Thiết kế khung giao diện & định tuyến trang cơ bản',
    label: 'FE',
    member: 'A',
    priority: 'High',
    milestone: 'Sprint 1',
    status: 'Done',
    deadline: '2026-12-06'
  },
  {
    id: 'QLHT-03',
    title: 'Kiểm thử form đăng nhập & xác thực phân quyền',
    label: 'Test',
    member: 'C',
    priority: 'High',
    milestone: 'Sprint 1',
    status: 'Review',
    deadline: '2026-12-10'
  },
  {
    id: 'QLHT-04',
    title: 'Xây dựng API đăng nhập & xác thực JWT',
    label: 'BE',
    member: 'B',
    priority: 'High',
    milestone: 'Sprint 1',
    status: 'Doing',
    deadline: '2026-12-11'
  },
  {
    id: 'QLHT-05',
    title: 'Xây dựng API lấy danh sách môn học theo kỳ',
    label: 'BE',
    member: 'B',
    priority: 'Medium',
    milestone: 'Sprint 1',
    status: 'Doing',
    deadline: '2026-12-12'
  },
  {
    id: 'QLHT-06',
    title: 'Xây dựng UI màn hình danh sách môn học',
    label: 'FE',
    member: 'A',
    priority: 'Medium',
    milestone: 'Sprint 1',
    status: 'To Do',
    deadline: '2026-12-14'
  },
  {
    id: 'QLHT-07',
    title: 'Viết kịch bản Test Case cho chức năng xem môn học',
    label: 'Test',
    member: 'D',
    priority: 'Low',
    milestone: 'Sprint 1',
    status: 'To Do',
    deadline: '2026-12-15'
  },
  {
    id: 'QLHT-08',
    title: 'Thiết kế bảng điểm & thống kê GPA cuối kỳ',
    label: 'DB',
    member: 'C',
    priority: 'Medium',
    milestone: 'Sprint 2',
    status: 'Backlog',
    deadline: '2026-12-22'
  }
];

let tasks = JSON.parse(localStorage.getItem('nhom7_jira_tasks')) || structuredClone(DEFAULT_TASKS);
let draggedTaskId = null;

const filterMemberEl = document.getElementById('filter-member');
const filterLabelEl = document.getElementById('filter-label');
const modalEl = document.getElementById('task-modal');
const taskFormEl = document.getElementById('task-form');

function saveTasks() {
  localStorage.setItem('nhom7_jira_tasks', JSON.stringify(tasks));
}

function isOverdue(dateStr, status) {
  if (status === 'Done') return false;
  const today = new Date().toISOString().split('T')[0];
  return dateStr < today;
}

function formatDateVN(dateStr) {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function updateSprintProgress() {
  const sprint1Tasks = tasks.filter(t => t.milestone === 'Sprint 1');
  const doneCount = sprint1Tasks.filter(t => t.status === 'Done').length;
  const totalCount = sprint1Tasks.length;
  const percent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  document.getElementById('progress-text').textContent = `${percent}% (${doneCount}/${totalCount} task Sprint 1)`;
  document.getElementById('progress-fill').style.width = `${percent}%`;
}

function renderBoard() {
  const selectedMember = filterMemberEl.value;
  const selectedLabel = filterLabelEl.value;

  STATUSES.forEach(status => {
    const colBody = document.getElementById(`col-${status}`);
    colBody.innerHTML = '';

    const filtered = tasks.filter(task => {
      const matchStatus = task.status === status;
      const matchMember = selectedMember === 'ALL' || task.member === selectedMember;
      const matchLabel = selectedLabel === 'ALL' || task.label === selectedLabel;
      return matchStatus && matchMember && matchLabel;
    });

    document.getElementById(`count-${status}`).textContent = filtered.length;

    filtered.forEach(task => {
      const currentIdx = STATUSES.indexOf(task.status);
      const overdueFlag = isOverdue(task.deadline, task.status);

      const card = document.createElement('div');
      card.className = 'card';
      card.draggable = true;
      card.dataset.id = task.id;

      card.innerHTML = `
        <div class="card-top">
          <div class="tag-group">
            <span class="badge badge-${task.label}">${task.label}</span>
            <span class="badge-milestone">${task.milestone}</span>
          </div>
          <span class="task-id">${task.id}</span>
        </div>
        <div class="card-title">${task.title}</div>
        <div class="card-meta">
          <span class="priority priority-${task.priority}">${task.priority}</span>
          <span class="deadline ${overdueFlag ? 'overdue' : ''}">
            ${overdueFlag ? 'Trễ hạn: ' : 'Hạn: '}${formatDateVN(task.deadline)}
          </span>
        </div>
        <div class="card-footer">
          <div class="assignee">
            <span class="avatar">${task.member}</span>
            <span>${MEMBER_NAMES[task.member]}</span>
          </div>
          <div class="move-btns">
            <button type="button" class="btn-move" data-dir="-1" title="Chuyển cột trước" ${currentIdx === 0 ? 'disabled' : ''}>&larr;</button>
            <button type="button" class="btn-move" data-dir="1" title="Chuyển cột tiếp theo" ${currentIdx === STATUSES.length - 1 ? 'disabled' : ''}>&rarr;</button>
          </div>
        </div>
      `;

      card.addEventListener('dragstart', () => {
        draggedTaskId = task.id;
        card.classList.add('dragging');
      });

      card.addEventListener('dragend', () => {
        draggedTaskId = null;
        card.classList.remove('dragging');
      });

      card.querySelectorAll('.btn-move').forEach(btn => {
        btn.addEventListener('click', () => {
          const dir = Number(btn.dataset.dir);
          const nextIdx = currentIdx + dir;
          if (nextIdx >= 0 && nextIdx < STATUSES.length) {
            task.status = STATUSES[nextIdx];
            saveTasks();
            renderBoard();
          }
        });
      });

      colBody.appendChild(card);
    });
  });

  updateSprintProgress();
}

document.querySelectorAll('.column').forEach(col => {
  col.addEventListener('dragover', e => {
    e.preventDefault();
    col.classList.add('drag-over');
  });

  col.addEventListener('dragleave', () => {
    col.classList.remove('drag-over');
  });

  col.addEventListener('drop', e => {
    e.preventDefault();
    col.classList.remove('drag-over');
    if (!draggedTaskId) return;

    const targetStatus = col.dataset.status;
    const task = tasks.find(t => t.id === draggedTaskId);
    if (task && task.status !== targetStatus) {
      task.status = targetStatus;
      saveTasks();
      renderBoard();
    }
  });
});

filterMemberEl.addEventListener('change', renderBoard);
filterLabelEl.addEventListener('change', renderBoard);

document.getElementById('btn-reset-filter').addEventListener('click', () => {
  filterMemberEl.value = 'ALL';
  filterLabelEl.value = 'ALL';
  renderBoard();
});

document.getElementById('btn-reset-demo').addEventListener('click', () => {
  tasks = structuredClone(DEFAULT_TASKS);
  saveTasks();
  renderBoard();
});

document.getElementById('btn-open-modal').addEventListener('click', () => {
  document.getElementById('task-deadline').value = '2026-12-16';
  modalEl.classList.add('active');
});

function closeModal() {
  modalEl.classList.remove('active');
  taskFormEl.reset();
}

document.getElementById('btn-close-modal').addEventListener('click', closeModal);
document.getElementById('btn-cancel-modal').addEventListener('click', closeModal);

taskFormEl.addEventListener('submit', e => {
  e.preventDefault();
  const nextNumber = String(tasks.length + 1).padStart(2, '0');
  const newTask = {
    id: `QLHT-${nextNumber}`,
    title: document.getElementById('task-title').value.trim(),
    label: document.getElementById('task-label').value,
    member: document.getElementById('task-member').value,
    priority: document.getElementById('task-priority').value,
    milestone: document.getElementById('task-sprint').value,
    status: document.getElementById('task-status').value,
    deadline: document.getElementById('task-deadline').value
  };

  tasks.unshift(newTask);
  saveTasks();
  closeModal();
  renderBoard();
});

renderBoard();
