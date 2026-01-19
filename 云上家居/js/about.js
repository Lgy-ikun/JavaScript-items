// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取页面元素
    const downBtn = document.getElementById('down');
    const aboutRight = document.getElementById('about-right');
    const jumpSection = document.getElementById('jump');
    const jumpTo = document.getElementById('jumpTo');

    // 初始隐藏跳转区域
    jumpSection.style.display = 'none';
    jumpSection.style.opacity = '0';
    jumpSection.style.transition = 'opacity 0.5s ease';

    // 为about-right添加过渡效果
    aboutRight.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

    // 点击事件处理
    downBtn.addEventListener('click', function(e) {
        e.preventDefault(); // 阻止默认链接行为
        
        // 图片动画效果：缩放并增加透明度
        aboutRight.style.transform = 'scale(1.05)';
        aboutRight.style.opacity = '0.7';
        
        // 动画结束后显示跳转区域
        setTimeout(() => {
            jumpSection.style.display = 'block';
            // 触发重排后添加透明度过渡
            setTimeout(() => {
                jumpSection.style.opacity = '1';
            }, 10);
            
            // 开始倒计时
            startCountdown();
        }, 800);
    });

    // 倒计时函数
    function startCountdown() {
        let count = 3;
        jumpTo.textContent = `将在 ${count} 秒后跳转...`;
        jumpTo.style.textAlign = 'center';
        jumpTo.style.padding = '20px';
        jumpTo.style.fontSize = '1.2rem';
        jumpTo.style.backgroundColor = '#f5f5f5';
        jumpTo.style.borderRadius = '8px';
        jumpTo.style.marginTop = '20px';

        const countdown = setInterval(() => {
            count--;
            if (count > 0) {
                jumpTo.textContent = `将在 ${count} 秒后跳转...`;
            } else if (count === 0) {
                jumpTo.textContent = '正在跳转...';
                clearInterval(countdown);
                // 倒计时结束后跳转
                setTimeout(() => {
                    window.location.href = './shuju.html';
                }, 500);
            }
        }, 1000);
    }

    // 为跳转区域添加鼠标悬停效果
    jumpTo.addEventListener('mouseover', function() {
        this.style.backgroundColor = '#e0e0e0';
        this.style.cursor = 'pointer';
    });

    jumpTo.addEventListener('mouseout', function() {
        this.style.backgroundColor = '#f5f5f5';
    });
});