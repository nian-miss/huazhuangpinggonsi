// form.js - 表单验证功能实现

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有表单验证
    initFormValidations();
});

// 初始化表单验证
function initFormValidations() {
    // 客户反馈表单
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateFeedbackForm(this)) {
                submitForm(this, 'feedback');
            }
        });
    }
    
    // 代理申请表单
    const agentForm = document.getElementById('agent-form');
    if (agentForm) {
        agentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateAgentForm(this)) {
                submitForm(this, 'agent');
            }
        });
    }
    
    // 添加实时验证
    addRealTimeValidation();
}

// 客户反馈表单验证
function validateFeedbackForm(form) {
    let isValid = true;
    
    // 清除之前的错误提示
    clearErrors(form);
    
    // 获取表单字段
    const name = form.querySelector('#name').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const email = form.querySelector('#email').value.trim();
    const feedbackType = form.querySelector('#feedback-type').value;
    const content = form.querySelector('#content').value.trim();
    
    // 验证姓名
    if (name === '') {
        showError(form.querySelector('#name'), '姓名不能为空');
        isValid = false;
    } else if (name.length < 2 || name.length > 20) {
        showError(form.querySelector('#name'), '姓名长度应在2-20个字符之间');
        isValid = false;
    }
    
    // 验证手机号
    if (phone === '') {
        showError(form.querySelector('#phone'), '手机号不能为空');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showError(form.querySelector('#phone'), '请输入有效的手机号');
        isValid = false;
    }
    
    // 验证邮箱
    if (email === '') {
        showError(form.querySelector('#email'), '邮箱不能为空');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError(form.querySelector('#email'), '请输入有效的邮箱地址');
        isValid = false;
    }
    
    // 验证反馈类型
    if (feedbackType === '') {
        showError(form.querySelector('#feedback-type'), '请选择反馈类型');
        isValid = false;
    }
    
    // 验证反馈内容
    if (content === '') {
        showError(form.querySelector('#content'), '反馈内容不能为空');
        isValid = false;
    } else if (content.length < 10) {
        showError(form.querySelector('#content'), '反馈内容不能少于10个字符');
        isValid = false;
    } else if (content.length > 500) {
        showError(form.querySelector('#content'), '反馈内容不能超过500个字符');
        isValid = false;
    }
    
    return isValid;
}

// 代理申请表单验证
function validateAgentForm(form) {
    let isValid = true;
    
    // 清除之前的错误提示
    clearErrors(form);
    
    // 获取表单字段
    const name = form.querySelector('#name').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const email = form.querySelector('#email').value.trim();
    const city = form.querySelector('#city').value.trim();
    const experience = form.querySelector('#experience').value.trim();
    const message = form.querySelector('#message').value.trim();
    
    // 验证姓名
    if (name === '') {
        showError(form.querySelector('#name'), '姓名不能为空');
        isValid = false;
    } else if (name.length < 2 || name.length > 20) {
        showError(form.querySelector('#name'), '姓名长度应在2-20个字符之间');
        isValid = false;
    }
    
    // 验证手机号
    if (phone === '') {
        showError(form.querySelector('#phone'), '手机号不能为空');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showError(form.querySelector('#phone'), '请输入有效的手机号');
        isValid = false;
    }
    
    // 验证邮箱
    if (email === '') {
        showError(form.querySelector('#email'), '邮箱不能为空');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError(form.querySelector('#email'), '请输入有效的邮箱地址');
        isValid = false;
    }
    
    // 验证城市
    if (city === '') {
        showError(form.querySelector('#city'), '城市不能为空');
        isValid = false;
    }
    
    // 验证经验描述
    if (experience === '') {
        showError(form.querySelector('#experience'), '请描述您的相关经验');
        isValid = false;
    } else if (experience.length < 50) {
        showError(form.querySelector('#experience'), '经验描述不能少于50个字符');
        isValid = false;
    } else if (experience.length > 300) {
        showError(form.querySelector('#experience'), '经验描述不能超过300个字符');
        isValid = false;
    }
    
    // 验证留言
    if (message === '') {
        showError(form.querySelector('#message'), '留言不能为空');
        isValid = false;
    } else if (message.length < 20) {
        showError(form.querySelector('#message'), '留言不能少于20个字符');
        isValid = false;
    } else if (message.length > 500) {
        showError(form.querySelector('#message'), '留言不能超过500个字符');
        isValid = false;
    }
    
    return isValid;
}

// 手机号验证
function validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

// 邮箱验证
function validateEmail(email) {
    const emailRegex = /^[\w.-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

// 显示错误提示
function showError(input, message) {
    // 创建错误提示元素
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    // 将错误提示添加到输入框下方
    const formGroup = input.closest('.form-group');
    if (formGroup) {
        formGroup.appendChild(errorElement);
    } else {
        input.parentNode.appendChild(errorElement);
    }
    
    // 添加错误样式到输入框
    input.classList.add('error');
}

// 清除错误提示
function clearErrors(form) {
    // 清除所有错误提示
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());
    
    // 清除所有输入框的错误样式
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => input.classList.remove('error'));
}

// 添加实时验证
function addRealTimeValidation() {
    // 所有需要实时验证的输入框
    const inputs = document.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // 清除当前输入框的错误提示
            const errorMessage = this.nextElementSibling;
            if (errorMessage && errorMessage.classList.contains('error-message')) {
                errorMessage.remove();
                this.classList.remove('error');
            }
            
            // 对特定字段进行实时验证
            if (this.id === 'phone') {
                if (this.value.trim() && !validatePhone(this.value.trim())) {
                    showError(this, '请输入有效的手机号');
                }
            } else if (this.id === 'email') {
                if (this.value.trim() && !validateEmail(this.value.trim())) {
                    showError(this, '请输入有效的邮箱地址');
                }
            } else if (this.id === 'name') {
                if (this.value.trim() && (this.value.length < 2 || this.value.length > 20)) {
                    showError(this, '姓名长度应在2-20个字符之间');
                }
            }
        });
    });
}

// 提交表单
function submitForm(form, formType) {
    // 模拟表单提交（实际项目中会发送AJAX请求）
    const submitBtn = form.querySelector('.btn[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // 显示加载状态
    submitBtn.textContent = '提交中...';
    submitBtn.disabled = true;
    
    // 模拟网络请求
    setTimeout(() => {
        // 显示提交成功提示
        showSuccessMessage(form, formType);
        
        // 重置表单
        form.reset();
        
        // 恢复按钮状态
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// 显示提交成功提示
function showSuccessMessage(form, formType) {
    // 创建成功提示元素
    const successElement = document.createElement('div');
    successElement.className = 'success-message';
    
    if (formType === 'feedback') {
        successElement.textContent = '感谢您的反馈，我们将尽快处理！';
    } else if (formType === 'agent') {
        successElement.textContent = '申请提交成功，我们将尽快与您联系！';
    }
    
    // 添加到表单顶部
    form.insertBefore(successElement, form.firstChild);
    
    // 3秒后自动隐藏提示
    setTimeout(() => {
        successElement.remove();
    }, 3000);
}

// 表单数据格式化（用于提交到服务器）
function formatFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    return data;
}

// 表单字段长度限制提示
function addLengthLimitHints() {
    const textareas = document.querySelectorAll('textarea');
    
    textareas.forEach(textarea => {
        const maxLength = textarea.getAttribute('maxlength');
        if (maxLength) {
            // 创建长度提示元素
            const lengthHint = document.createElement('div');
            lengthHint.className = 'length-hint';
            lengthHint.textContent = `0/${maxLength}`;
            
            // 添加到文本框下方
            const formGroup = textarea.closest('.form-group');
            if (formGroup) {
                formGroup.appendChild(lengthHint);
            }
            
            // 监听输入变化
            textarea.addEventListener('input', function() {
                const currentLength = this.value.length;
                lengthHint.textContent = `${currentLength}/${maxLength}`;
                
                // 当接近最大长度时改变颜色
                if (currentLength > maxLength * 0.8) {
                    lengthHint.style.color = '#e84c3d';
                } else {
                    lengthHint.style.color = '#666';
                }
            });
        }
    });
}
