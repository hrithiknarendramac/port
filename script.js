/**
 * Hrithik Narendra - Portfolio JavaScript (Upgraded Version)
 * Controls background automation flow, custom cursor, skills tooltips,
 * project filters, scroll observers, active navbar states, and lightbox.
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileNav();
    initTypingEffect();
    initScrollAnimations();
    initActiveNavObserver();
    initCustomCursor();
    initSkillTooltips();
    initProjectFilters();
    initArtLightbox();
    initContactForm();
    initBackToTop();
    initFlowCanvas();
});

// ==========================================
// 1. Header Scroll Effect
// ==========================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ==========================================
// 2. Mobile Navigation Toggle
// ==========================================
function initMobileNav() {
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !isExpanded);
        navLinksContainer.classList.toggle('active');
        
        const icon = mobileToggle.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    document.addEventListener('click', (e) => {
        if (!mobileToggle.contains(e.target) && !navLinksContainer.contains(e.target)) {
            navLinksContainer.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        }
    });
}

// ==========================================
// 3. Typing Effect in Hero
// ==========================================
function initTypingEffect() {
    const target = document.getElementById('typed-text');
    if (!target) return;

    const words = ["RPA Developer.", "Automation Engineer.", "AI Enthusiast."];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIdx];
        
        if (isDeleting) {
            target.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 50;
        } else {
            target.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIdx === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    setTimeout(type, 1000);
}

// ==========================================
// 4. Scroll Reveal Animations (Intersection Observer)
// ==========================================
function initScrollAnimations() {
    const animElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.05,
            rootMargin: '0px 0px -60px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animElements.forEach(el => observer.observe(el));
    } else {
        animElements.forEach(el => el.classList.add('visible'));
    }
}

// ==========================================
// 5. Active Link Scrolling Highlight
// ==========================================
function initActiveNavObserver() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0,
            rootMargin: '-30% 0px -70% 0px' // Triggers active link when section takes up middle of viewport
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);
        
        sections.forEach(section => observer.observe(section));
    }
}

// ==========================================
// 6. Custom Mouse Cursor (Desktop)
// ==========================================
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const cursorTrail = document.getElementById('custom-cursor-trail');
    
    if (!cursor || !cursorTrail) return;

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;
    let isMoving = false;

    // Follow mouse coordinates
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMoving = true;
        
        // Instant position for the core dot
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Animate trail lag
    function animateCursorTrail() {
        if (isMoving) {
            // LERP interpolation
            trailX += (mouseX - trailX) * 0.18;
            trailY += (mouseY - trailY) * 0.18;
            
            cursorTrail.style.left = `${trailX}px`;
            cursorTrail.style.top = `${trailY}px`;
        }
        requestAnimationFrame(animateCursorTrail);
    }
    animateCursorTrail();

    // Hover scales on links, buttons, and tags
    const hoverElements = document.querySelectorAll('a, button, .skill-tag, .art-card, .filter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorTrail.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorTrail.classList.remove('hover');
        });
    });

    // Hide cursor when leaving document body
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorTrail.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorTrail.style.opacity = '1';
    });
}

// ==========================================
// 7. Clickable Skill Tooltips
// ==========================================
function initSkillTooltips() {
    const tags = document.querySelectorAll('.skill-tag');

    tags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.stopPropagation();

            const years = tag.getAttribute('data-years');
            const details = tag.getAttribute('data-details');
            
            // Check if tooltip is already active inside this element
            const activeTooltip = tag.querySelector('.skill-tooltip');
            
            // Close all tooltips on the page first
            dismissAllTooltips();
            
            if (!activeTooltip) {
                // Spawn dynamic tooltip inside the clicked tag
                const tooltip = document.createElement('div');
                tooltip.className = 'skill-tooltip';
                tooltip.innerHTML = `
                    <h5><span>Experience</span><span>${years} Yrs</span></h5>
                    <p>${details}</p>
                `;
                
                tag.appendChild(tooltip);
                
                // Trigger reflow to start transition
                setTimeout(() => tooltip.classList.add('active'), 10);
            }
        });
    });

    // Close tooltips when clicking anywhere else
    document.addEventListener('click', () => {
        dismissAllTooltips();
    });

    function dismissAllTooltips() {
        const activeTooltips = document.querySelectorAll('.skill-tooltip');
        activeTooltips.forEach(tooltip => {
            tooltip.classList.remove('active');
            // Remove from DOM after animation completes
            setTimeout(() => tooltip.remove(), 300);
        });
    }
}

// ==========================================
// 8. Projects & Timeline Filtering
// ==========================================
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            timelineItems.forEach(item => {
                const categories = item.getAttribute('data-category').split(' ');

                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.classList.remove('hidden-filter');
                } else {
                    item.classList.add('hidden-filter');
                }
            });
        });
    });
}

// ==========================================
// 9. Art Gallery Lightbox Modal
// ==========================================
function initArtLightbox() {
    const artCards = document.querySelectorAll('.art-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const closeBtn = document.querySelector('.lightbox-close');

    if (!lightbox) return;

    artCards.forEach(card => {
        card.addEventListener('click', () => {
            const imgPath = card.getAttribute('data-src');
            const title = card.querySelector('h4').textContent;
            const desc = card.querySelector('.art-meta').textContent;

            lightboxImg.src = imgPath;
            lightboxImg.alt = title;
            lightboxTitle.textContent = title;
            lightboxDesc.textContent = desc;

            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 400);
    }

    closeBtn.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

// ==========================================
// 10. Contact Form Validation & Simulated Send
// ==========================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusDiv = document.getElementById('form-status');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const submitBtn = form.querySelector('button[type="submit"]');
        const origBtnHtml = submitBtn.innerHTML;

        if (!name || !email || !message) {
            showStatus('Please fill in all fields.', 'error');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Connecting Server <i class="fa-solid fa-circle-notch fa-spin"></i>';
        statusDiv.style.display = 'none';

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = origBtnHtml;
            
            showStatus('System Response: Handshake successful. Message queued for delivery.', 'success');
            form.reset();
        }, 1500);
    });

    function showStatus(msg, type) {
        statusDiv.textContent = msg;
        statusDiv.className = `form-status ${type}`;
        statusDiv.style.display = 'block';
    }
}

// ==========================================
// 11. Back to Top Button
// ==========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// 12. Interactive Flow Canvas (UiPath Flowchart)
// ==========================================
function initFlowCanvas() {
    const canvas = document.getElementById('flow-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let nodes = [];
    const maxDistance = 180; // connection limit
    let mouse = { x: null, y: null, active: false };

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createNodes();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
        mouse.active = false;
    });

    // Node blueprint mimicking flowchart diagrams
    class FlowNode {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            // Extremely slow, floating nodes (slower speed)
            this.vx = (Math.random() - 0.5) * 0.15;
            this.vy = (Math.random() - 0.5) * 0.15;
            
            this.shape = Math.floor(Math.random() * 3); // 0=Circle, 1=Rect, 2=Diamond
            this.size = Math.random() * 6 + 4;
            
            const labels = ["RE-Framework", "Orchestrator", "DU Engine", "API Post", "QueueItem", "ML Model", "JSON Parse", "Trigger", "MFA Lock", "Excel Read", "Xero Sync", "Python Script"];
            this.label = Math.random() < 0.12 ? labels[Math.floor(Math.random() * labels.length)] : null;
            
            // Neon colors
            this.color = Math.random() < 0.6 ? 'rgba(0, 212, 255, 0.45)' : 'rgba(123, 94, 248, 0.45)';
            this.glowColor = this.color.replace('0.45', '0.8');
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Soft wall boundary checks
            if (this.x < 50 || this.x > width - 50) this.vx *= -1;
            if (this.y < 50 || this.y > height - 50) this.vy *= -1;
        }

        draw() {
            ctx.save();
            ctx.strokeStyle = this.color;
            ctx.fillStyle = 'rgba(8, 11, 18, 0.95)';
            ctx.lineWidth = 1.5;

            ctx.shadowBlur = 10;
            ctx.shadowColor = this.glowColor;

            if (this.shape === 0) {
                // Circle Node
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            } 
            else if (this.shape === 1) {
                // Rectangle Node (Process Box)
                const w = this.size * 2.4;
                const h = this.size * 1.4;
                ctx.beginPath();
                ctx.rect(this.x - w/2, this.y - h/2, w, h);
                ctx.fill();
                ctx.stroke();
            } 
            else {
                // Diamond Node (Decision Block)
                const d = this.size * 1.8;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y - d);
                ctx.lineTo(this.x + d, this.y);
                ctx.lineTo(this.x, this.y + d);
                ctx.lineTo(this.x - d, this.y);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }

            if (this.label) {
                ctx.shadowBlur = 0;
                ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
                ctx.font = '9px "JetBrains Mono", monospace';
                ctx.textAlign = 'center';
                ctx.fillText(this.label, this.x, this.y - this.size - 6);
            }

            ctx.restore();
        }
    }

    function createNodes() {
        nodes = [];
        const count = Math.floor((width * height) / 22000);
        const cappedCount = Math.min(Math.max(count, 30), 80);
        
        for (let i = 0; i < cappedCount; i++) {
            const x = Math.random() * (width - 100) + 50;
            const y = Math.random() * (height - 100) + 50;
            nodes.push(new FlowNode(x, y));
        }
    }

    function drawConnections() {
        for (let i = 0; i < nodes.length; i++) {
            const nodeA = nodes[i];
            
            // Connect to mouse
            if (mouse.active) {
                const dx = mouse.x - nodeA.x;
                const dy = mouse.y - nodeA.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                
                if (dist < maxDistance + 50) {
                    ctx.save();
                    const alpha = (1 - dist / (maxDistance + 50)) * 0.15;
                    ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(nodeA.x, nodeA.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                    ctx.restore();
                }
            }

            // Connect to other close nodes
            for (let j = i + 1; j < nodes.length; j++) {
                const nodeB = nodes[j];
                const dx = nodeB.x - nodeA.x;
                const dy = nodeB.y - nodeA.y;
                const dist = Math.sqrt(dx*dx + dy*dy);

                if (dist < maxDistance) {
                    ctx.save();
                    const alpha = (1 - dist / maxDistance) * 0.12;
                    
                    // Style: Dashed connector lines (UiPath connections)
                    ctx.setLineDash([4, 4]);
                    
                    const grad = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
                    grad.addColorStop(0, nodeA.color.replace('0.45', alpha.toString()));
                    grad.addColorStop(1, nodeB.color.replace('0.45', alpha.toString()));
                    
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 1;
                    
                    ctx.beginPath();
                    ctx.moveTo(nodeA.x, nodeA.y);
                    ctx.lineTo(nodeB.x, nodeB.y);
                    ctx.stroke();
                    
                    // Reset dash for drawing packets
                    ctx.setLineDash([]);
                    
                    // Flowing Packet dots traveling along connectors
                    // The time parameter drives the speed of the packets
                    const timeSeed = 3000; // time in ms to complete traverse
                    const progress = ((Date.now() + (i * 230) + (j * 170)) % timeSeed) / timeSeed;
                    
                    const packetX = nodeA.x + dx * progress;
                    const packetY = nodeA.y + dy * progress;
                    
                    ctx.shadowBlur = 8;
                    ctx.shadowColor = nodeA.color.replace('0.45', '1');
                    ctx.fillStyle = nodeA.color.replace('0.45', (alpha * 3.5).toString());
                    
                    ctx.beginPath();
                    ctx.arc(packetX, packetY, 2.5, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.restore();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        nodes.forEach(node => {
            node.update();
            node.draw();
        });

        drawConnections();

        requestAnimationFrame(animate);
    }

    createNodes();
    animate();
}
