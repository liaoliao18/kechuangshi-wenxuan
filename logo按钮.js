// 获取DOM元素
const openModalBtn = document.getElementById('openModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModal');

// 打开弹窗函数
function openModal() {
    modalOverlay.classList.add('show');
    // 防止背景滚动
    document.body.style.overflow = 'hidden';
}

// 关闭弹窗函数
function closeModal() {
    modalOverlay.classList.remove('show');
    // 恢复背景滚动
    document.body.style.overflow = 'auto';
}

// 点击按钮打开弹窗
openModalBtn.addEventListener('click', openModal);

// 点击关闭按钮关闭弹窗
closeModalBtn.addEventListener('click', closeModal);

// 点击遮罩层关闭弹窗
modalOverlay.addEventListener('click', function(e) {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// 按ESC键关闭弹窗
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('show')) {
        closeModal();
    }
});