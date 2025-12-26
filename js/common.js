// common.js - 公共交互功能实现

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化图片轮播
    initCarousel();
    // 初始化回到顶部按钮
    initTopButton();
    // 初始化产品分类标签
    initCategoryTabs();
    // 初始化产品详情弹窗
    initProductModal();
});

// 图片轮播功能
function initCarousel() {
    const carousels = document.querySelectorAll('.carousel');
    
    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        const indicators = carousel.querySelectorAll('.indicator');
        
        let currentIndex = 0;
        const slideCount = slides.length;
        const intervalTime = 5000;
        let slideInterval;
        
        // 显示指定索引的幻灯片
        function showSlide(index) {
            // 隐藏所有幻灯片
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                indicators[i].classList.remove('active');
            });
            
            // 显示当前幻灯片
            slides[index].classList.add('active');
            indicators[index].classList.add('active');
            currentIndex = index;
        }
        
        // 下一张幻灯片
        function nextSlide() {
            const nextIndex = (currentIndex + 1) % slideCount;
            showSlide(nextIndex);
        }
        
        // 上一张幻灯片
        function prevSlide() {
            const prevIndex = (currentIndex - 1 + slideCount) % slideCount;
            showSlide(prevIndex);
        }
        
        // 自动轮播
        function startAutoSlide() {
            stopAutoSlide();
            slideInterval = setInterval(nextSlide, intervalTime);
        }
        
        // 停止自动轮播
        function stopAutoSlide() {
            clearInterval(slideInterval);
        }
        
        // 事件监听
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                stopAutoSlide();
                prevSlide();
                startAutoSlide();
            });
            
            nextBtn.addEventListener('click', () => {
                stopAutoSlide();
                nextSlide();
                startAutoSlide();
            });
        }
        
        // 指示器点击事件
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                stopAutoSlide();
                showSlide(index);
                startAutoSlide();
            });
        });
        
        // 鼠标悬停时停止轮播
        carousel.addEventListener('mouseenter', stopAutoSlide);
        carousel.addEventListener('mouseleave', startAutoSlide);
        
        // 初始化显示第一张幻灯片并开始自动轮播
        showSlide(0);
        startAutoSlide();
    });
}

// 回到顶部按钮功能
function initTopButton() {
    const topBtn = document.querySelector('.top-btn');
    
    if (topBtn) {
        // 监听页面滚动
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                topBtn.classList.add('visible');
            } else {
                topBtn.classList.remove('visible');
            }
        });
        
        // 点击回到顶部
        topBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// 产品分类标签功能
function initCategoryTabs() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 移除所有标签的active类
            categoryTabs.forEach(t => t.classList.remove('active'));
            // 添加当前标签的active类
            tab.classList.add('active');
            
            // 根据标签切换产品列表（实际项目中需要根据分类ID加载对应产品）
            const categoryId = tab.dataset.category;
            filterProducts(categoryId);
        });
    });
}

// 根据分类筛选产品
function filterProducts(categoryId) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (categoryId === 'all' || card.dataset.category === categoryId) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// 产品详情弹窗功能
function initProductModal() {
    const productCards = document.querySelectorAll('.product-card');
    const modal = document.querySelector('.product-modal');
    const closeModal = document.querySelector('.close-modal');
    
    if (productCards.length > 0 && modal && closeModal) {
        // 点击产品卡片打开弹窗
        productCards.forEach(card => {
            card.addEventListener('click', () => {
                // 获取产品信息（实际项目中可以通过API获取详细信息）
                const productName = card.querySelector('.product-name').textContent;
                const productPrice = card.querySelector('.product-price').textContent;
                const productImage = card.querySelector('.product-image').src;
                
                // 填充弹窗内容
                modal.querySelector('.modal-image').src = productImage;
                modal.querySelector('.modal-info h2').textContent = productName;
                modal.querySelector('.modal-price').textContent = productPrice;
                
                // 显示弹窗
                modal.style.display = 'block';
            });
        });
        
        // 点击关闭按钮关闭弹窗
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        // 点击弹窗外部关闭弹窗
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// 导航栏下拉菜单功能（已通过CSS实现，这里可以添加更多交互效果）
function initDropdownMenu() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const dropdownContent = dropdown.querySelector('.dropdown-content');
        
        dropdown.addEventListener('mouseenter', () => {
            dropdownContent.style.opacity = '0';
            dropdownContent.style.display = 'block';
            
            // 添加淡入效果
            setTimeout(() => {
                dropdownContent.style.opacity = '1';
            }, 10);
        });
        
        dropdown.addEventListener('mouseleave', () => {
            dropdownContent.style.opacity = '0';
            
            // 添加淡出效果
            setTimeout(() => {
                dropdownContent.style.display = 'none';
            }, 300);
        });
    });
}

// 平滑滚动到锚点
function smoothScrollToAnchor() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });
}
