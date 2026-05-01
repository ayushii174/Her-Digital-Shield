document.addEventListener('DOMContentLoaded', () => {
    /* --- AUTH & PROFILE LOGIC --- */
    const landingView = document.getElementById('view-landing');
    const loginView = document.getElementById('view-login');
    const signupView = document.getElementById('view-signup');
    const homeView = document.getElementById('view-home');
    const bottomNav = document.getElementById('bottom-nav');
    
    // Bottom switch links
    const goToLogin = document.getElementById('go-to-login');
    const goToSignup = document.getElementById('go-to-signup');
    
    const headerBrand = document.getElementById('header-brand');
    const userActions = document.getElementById('header-user-actions');
    const headerAvatar = document.getElementById('header-avatar');
    
    /* --- LANDING LOGIC --- */
    const mainAppContainer = document.getElementById('main-app-container');
    const landingJoinBtn = document.getElementById('landing-join-btn');
    const landingExploreBtn = document.getElementById('landing-explore-btn');
    const landingLoginBtn = document.getElementById('landing-login-btn');

    function enterApp(targetView) {
        if (landingView) landingView.classList.remove('active');
        if (mainAppContainer) mainAppContainer.style.display = 'flex';
        
        const profileStr = localStorage.getItem('hds_user_profile');
        if (headerBrand) headerBrand.classList.remove('hidden');
        
        const brandText = document.getElementById('header-brand-text');
        if (brandText) brandText.style.display = 'inline';

        if (profileStr && targetView !== 'signup') {
            // Existing user, show login page
            loginView.classList.add('active');
            signupView.classList.remove('active');
        } else {
            // New user, show signup page
            signupView.classList.add('active');
            loginView.classList.remove('active');
        }
    }

    if (landingJoinBtn) landingJoinBtn.addEventListener('click', () => enterApp('signup'));
    if (landingExploreBtn) landingExploreBtn.addEventListener('click', () => enterApp('signup'));
    if (landingLoginBtn) landingLoginBtn.addEventListener('click', () => enterApp('login'));
    
    // Nav Links Logic
    const linkHome = document.getElementById('landing-link-home');
    const linkFeatures = document.getElementById('landing-link-features');
    const linkSafety = document.getElementById('landing-link-safety');
    const searchInput = document.getElementById('safety-search-input');

    if (linkHome) {
        linkHome.addEventListener('click', (e) => {
            e.preventDefault();
            landingView.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    if (linkFeatures) {
        linkFeatures.addEventListener('click', (e) => {
            e.preventDefault();
            enterApp('signup');
        });
    }
    if (linkSafety) {
        linkSafety.addEventListener('click', (e) => {
            e.preventDefault();
            landingView.scrollTo({ top: 0, behavior: 'smooth' });
            if (searchInput) searchInput.focus();
        });
    }

    // Search Box Logic
    const searchBtn = document.getElementById('safety-search-btn');
    const searchResult = document.getElementById('safety-search-result');

    if (searchBtn && searchInput && searchResult) {
        function performSearch() {
            const query = searchInput.value.toLowerCase().trim();
            if (!query) return;
            
            searchResult.style.display = 'block';
            if (query.includes('blackmail') || query.includes('sextortion')) {
                searchResult.innerHTML = '<strong><i class="fa-solid fa-camera-retro"></i> Blackmail / Sextortion:</strong><br>Do not pay the ransom. Deactivate your social media temporarily. Preserve chat histories and report at cybercrime.gov.in.';
            } else if (query.includes('harassment') || query.includes('abuse') || query.includes('bully')) {
                searchResult.innerHTML = '<strong><i class="fa-solid fa-users-slash"></i> Online Harassment:</strong><br>Do not engage. Take screenshots of messages and URLs. Block the user and report them on the platform and cybercrime.gov.in.';
            } else if (query.includes('fraud') || query.includes('money') || query.includes('bank') || query.includes('scam')) {
                searchResult.innerHTML = '<strong><i class="fa-solid fa-money-bill-wave"></i> Financial Fraud:</strong><br>Immediately call National Cyber Crime Helpline at <strong>1930</strong> or your bank to block accounts. Note down transaction IDs.';
            } else if (query.includes('fake') || query.includes('call') || query.includes('siren') || query.includes('stalk')) {
                searchResult.innerHTML = '<strong><i class="fa-solid fa-phone-volume"></i> Physical Threat / Stalking:</strong><br>Use our App\'s Fake Call and Remote Siren features to quickly escape uncomfortable situations. Create an account to use these tools!';
            } else {
                searchResult.innerHTML = '<strong><i class="fa-solid fa-shield-halved"></i> General Safety Tip:</strong><br>Always stay vigilant. Never share sensitive information (OTP, PINs) online. Join us to access our full Cyber Help center and Complaint Generator.';
            }
        }

        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }
    
    const navItems = document.querySelectorAll('.nav-item');

    // Tap Avatar to switch to Profile Tab
    if (userActions) {
        userActions.addEventListener('click', () => {
            if(navItems.length >= 3) {
                navItems[2].click();
            }
            // Ensure style is looking clickable
            userActions.style.cursor = 'pointer';
        });
    }

    if(goToLogin && goToSignup) {
        goToLogin.addEventListener('click', () => {
            signupView.classList.remove('active');
            loginView.classList.add('active');
        });
        goToSignup.addEventListener('click', () => {
            loginView.classList.remove('active');
            signupView.classList.add('active');
        });
    }

    function doLogin() {
        if(loginView) loginView.classList.remove('active');
        if(signupView) signupView.classList.remove('active');
        homeView.classList.add('active');
        bottomNav.style.display = 'flex';
        userActions.classList.remove('hidden');
        if(headerBrand) headerBrand.classList.remove('hidden');
        const brandText = document.getElementById('header-brand-text');
        if (brandText) brandText.style.display = 'inline'; // Ensure text is visible in main app
        
        // Ensure home nav is set to active
        navItems.forEach(nav => nav.classList.remove('active'));
        if(navItems.length > 0) navItems[0].classList.add('active');
        
        populateUserProfile();
        startLocationTracking();
    }

    const sirenBtn = document.getElementById('siren-btn');
    if(sirenBtn) {
        sirenBtn.addEventListener('click', () => {
            if (contacts.length === 0) {
                alert("Please add emergency contacts first!");
                navItems[3].click(); // Switch to profile tab (now 4th item)
                return;
            }

            const confirmAlert = confirm("This will send a Remote Siren Alert to all your emergency contacts. Proceed?");
            if (confirmAlert) {
                let message = "EMERGENCY! I am in danger. PLEASE TURN YOUR PHONE VOLUME UP AND HELP ME. ";
                if (trackLat && trackLng) {
                    message += `My location: https://maps.google.com/?q=${trackLat},${trackLng}`;
                }
                
                const phoneNumbers = contacts.map(c => c.phone).join(',');
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                const separator = isIOS ? '&' : '?';
                const smsLink = `sms:${phoneNumbers}${separator}body=${encodeURIComponent(message)}`;
                window.location.href = smsLink;
            }
        });
    }

    const fakecallBtn = document.getElementById('fakecall-btn');
    const fakeCallOverlay = document.getElementById('fake-call-overlay');
    const fakeCallDecline = document.getElementById('fake-call-decline');
    const fakeCallAccept = document.getElementById('fake-call-accept');
    
    if(fakecallBtn && fakeCallOverlay) {
        fakecallBtn.addEventListener('click', () => {
            fakeCallOverlay.classList.add('active');
        });
        
        fakeCallDecline.addEventListener('click', () => {
            fakeCallOverlay.classList.remove('active');
        });
        
        fakeCallAccept.addEventListener('click', () => {
            const statusText = document.getElementById('fake-call-status');
            statusText.innerText = "00:01 - Connected";
            fakeCallAccept.style.animation = 'none';
            fakeCallAccept.style.background = '#333';
            
            // Hang up after 5 simulated seconds
            setTimeout(()=>{
                fakeCallOverlay.classList.remove('active');
                statusText.innerText = "Mobile... detecting connection";
                fakeCallAccept.style.animation = 'pulseCall 1.5s infinite';
                fakeCallAccept.style.background = '#10b981';
            }, 5000);
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('login-email').value.trim();
            const pinInput = document.getElementById('login-pin').value;
            const errorMsg = document.getElementById('login-error-msg');
            
            const profileStr = localStorage.getItem('hds_user_profile');
            
            if (!profileStr) {
                errorMsg.innerText = "No account found. Please sign up first!";
                errorMsg.style.display = "block";
                return;
            }
            
            try {
                const profile = JSON.parse(profileStr);
                // Check email (case-insensitive) and exact PIN match
                if (profile.email.toLowerCase() !== emailInput.toLowerCase() || profile.pin !== pinInput) {
                    errorMsg.innerText = "Incorrect Email or PIN. Please try again.";
                    errorMsg.style.display = "block";
                    return;
                }
                
                // Success
                errorMsg.style.display = "none";
                doLogin();
            } catch (err) {
                errorMsg.innerText = "There was an error accessing your account.";
                errorMsg.style.display = "block";
            }
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const phone = document.getElementById('signup-phone').value;
            const pin = document.getElementById('signup-pin').value;
            
            const profile = { name, email, phone, pin };
            
            fetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profile)
            })
            .then(res => res.json())
            .then(data => {
                localStorage.setItem('hds_user_profile', JSON.stringify(profile));
                doLogin();
            })
            .catch(err => {
                console.error('Error saving user to DB', err);
                // Fallback to local storage
                localStorage.setItem('hds_user_profile', JSON.stringify(profile));
                doLogin();
            });
        });
    }

    function populateUserProfile() {
        const profileStr = localStorage.getItem('hds_user_profile');
        if (profileStr) {
            const profile = JSON.parse(profileStr);
            const initials = profile.name.substring(0,2).toUpperCase();
            if(headerAvatar) headerAvatar.innerText = initials;
            
            const homeGreeting = document.getElementById('home-greeting');
            if(homeGreeting) {
                const firstName = profile.name.split(' ')[0];
                homeGreeting.innerText = `Stay Safe, ${firstName}!`;
            }
            
            const profileDetails = document.getElementById('user-profile-details');
            if(profileDetails) {
                profileDetails.classList.remove('hidden');
                profileDetails.innerHTML = `
                    <div class="avatar-large">${initials}</div>
                    <h3 style="margin-bottom: 5px;">${profile.name}</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">${profile.email}</p>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 10px;">${profile.phone}</p>
                    <button id="logout-btn" class="outline-btn" style="margin-top: 10px; width: 100%;">Logout</button>
                `;
                document.getElementById('logout-btn').addEventListener('click', () => {
                    location.reload();
                });
            }
        }
    }

    /* --- TAB NAVIGATION LOGIC --- */
    const views = document.querySelectorAll('.view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active to clicked nav item
            item.classList.add('active');

            // Hide all views
            views.forEach(view => view.classList.remove('active'));
            
            // Show target view
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    /* --- ACCORDION LOGIC --- */
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const parent = acc.parentElement;
            // Close others
            document.querySelectorAll('.accordion-item').forEach(item => {
                if (item !== parent) item.classList.remove('active');
            });
            // Toggle current
            parent.classList.toggle('active');
        });
    });

    /* --- COMPLAINT GENERATOR LOGIC --- */
    const generateBtn = document.getElementById('generate-btn');
    const copySuccess = document.getElementById('copy-success');

    generateBtn.addEventListener('click', () => {
        const name = document.getElementById('c-name').value || '[Your Name]';
        const date = document.getElementById('c-date').value || '[Date of Incident]';
        const desc = document.getElementById('c-desc').value || '[Description]';

        const template = `To The Officer-in-Charge,\nCyber Crime Cell,\n\nSubject: Complaint regarding Cyber Incident\n\nRespected Sir/Madam,\nI, ${name}, wish to report an incident that took place on ${date}.\n\nDetails of the incident:\n${desc}\n\nI request you to kindly look into this matter urgently and take necessary action.\n\nSincerely,\n${name}`;

        navigator.clipboard.writeText(template).then(() => {
            // Save to backend API
            fetch('/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ victim: name, incidentDate: date, description: desc, content: template })
            })
            .then(() => {
                renderReports();
                // Show success message
                copySuccess.classList.remove('hidden');
                setTimeout(() => {
                    copySuccess.classList.add('hidden');
                }, 3000);
            })
            .catch(err => console.error('Failed to save complaint', err));
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            alert("Unable to copy to clipboard. Please grant permissions or try manually.");
        });
    });

    /* --- REPORTS LIST LOGIC --- */
    const reportsListEl = document.getElementById('reports-list');

    function renderReports() {
        fetch('/api/complaints')
            .then(res => res.json())
            .then(reports => {
                reportsListEl.innerHTML = '';

                if (reports.length === 0) {
                    reportsListEl.innerHTML = '<p class="empty-state">No reports generated yet.</p>';
                    return;
                }

                reports.forEach((report) => {
                    const card = document.createElement('div');
                    card.className = 'glass-card';
                    card.style.marginBottom = '15px';
                    card.style.padding = '15px';
                    
                    const displayDate = report.createdAt ? new Date(report.createdAt).toLocaleDateString() : report.incidentDate;
                    
                    card.innerHTML = `
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                            <strong style="color: var(--primary-btn);">Report #${report.id.toString().slice(-6)}</strong>
                            <span style="font-size: 0.8rem; color: var(--text-muted);">${displayDate}</span>
                        </div>
                        <div style="font-size: 0.9rem; color: #cbd5e1; white-space: pre-wrap; margin-bottom: 10px; max-height: 100px; overflow-y: auto; background: rgba(0,0,0,0.2); padding: 10px; border-radius: 4px;">${report.content}</div>
                        <button class="text-btn copy-report-btn" data-id="${report.id}" style="font-size: 0.8rem; color: var(--primary-btn); background: none; border: none; cursor: pointer; padding: 0;">
                            <i class="fa-solid fa-copy"></i> Copy Again
                        </button>
                    `;
                    reportsListEl.appendChild(card);
                });

                document.querySelectorAll('.copy-report-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const id = e.currentTarget.getAttribute('data-id');
                        const report = reports.find(r => r.id == id);
                        if (report) {
                            navigator.clipboard.writeText(report.content).then(() => {
                                alert("Report copied to clipboard!");
                            });
                        }
                    });
                });
            })
            .catch(err => {
                console.error('Error fetching reports:', err);
                reportsListEl.innerHTML = '<p class="empty-state">Failed to load reports.</p>';
            });
    }

    renderReports();

    /* --- CONTACTS (LOCAL STORAGE) LOGIC --- */
    const contactForm = document.getElementById('add-contact-form');
    const contactsListEl = document.getElementById('contacts-list');
    
    // Load contacts from local storage
    let contacts = JSON.parse(localStorage.getItem('hds_contacts')) || [];

    function saveContacts() {
        localStorage.setItem('hds_contacts', JSON.stringify(contacts));
    }

    function renderContacts() {
        contactsListEl.innerHTML = '';
        if (contacts.length === 0) {
            contactsListEl.innerHTML = '<p class="empty-state">No emergency contacts added yet.</p>';
            return;
        }

        contacts.forEach((contact, index) => {
            const card = document.createElement('div');
            card.className = 'contact-card';
            card.innerHTML = `
                <div class="contact-info">
                    <h4>${contact.name}</h4>
                    <p>${contact.phone}</p>
                </div>
                <button class="delete-btn" data-index="${index}" title="Remove contact">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            contactsListEl.appendChild(card);
        });

        // Attach delete listeners
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.getAttribute('data-index');
                contacts.splice(index, 1);
                saveContacts();
                renderContacts();
            });
        });
    }

    // Initial render
    renderContacts();

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('contact-name');
        const phoneInput = document.getElementById('contact-phone');

        if (nameInput.value && phoneInput.value) {
            contacts.push({ name: nameInput.value, phone: phoneInput.value });
            saveContacts();
            renderContacts();
            // Reset form
            nameInput.value = '';
            phoneInput.value = '';
        }
    });

    /* --- SOS BUTTON & GEOLOCATION LOGIC --- */
    const sosBtn = document.getElementById('sos-btn');
    const pulseIndicator = document.querySelector('.pulse-indicator');
    const locText = document.getElementById('current-location-text');
    
    let trackLat = null;
    let trackLng = null;

    function startLocationTracking() {
        if(navigator.geolocation) {
            navigator.geolocation.watchPosition((position) => {
                trackLat = position.coords.latitude;
                trackLng = position.coords.longitude;
                if(locText) {
                    locText.innerHTML = `Lat: ${trackLat.toFixed(5)} &nbsp;&nbsp;|&nbsp;&nbsp; Lng: ${trackLng.toFixed(5)}<br><span style="color: #10B981; font-weight: 600; margin-top: 8px; display: inline-block;">Ready to protect you</span>`;
                }
            }, (err) => {
                if(locText) locText.innerHTML = '<span style="color: var(--accent-red);">Location access required for protection.</span>';
            }, { enableHighAccuracy: true });
        }
    }

    sosBtn.addEventListener('click', () => {
        if (contacts.length === 0) {
            alert("Please add at least one emergency contact in the Profile tab first.");
            // Switch to profile tab
            navItems[2].click();
            return;
        }

        sosBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

        // Get Latest Location or fallback to tracked
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    sendSMSAlert(lat, lng);
                },
                (error) => {
                    console.warn("Location access denied or failed. Fallback to tracker.");
                    sendSMSAlert(trackLat, trackLng);
                },
                { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
            );
        } else {
            console.warn("Geolocation is not supported by this browser.");
            sendSMSAlert(trackLat, trackLng);
        }
    });

    function sendSMSAlert(lat, lng) {
        // Restore SOS button text
        sosBtn.innerHTML = '<span>SOS</span>';
        
        let message = "SOS! I need help immediately.";
        if (lat && lng) {
            message += ` My current location is: https://maps.google.com/?q=${lat},${lng}`;
        }
        
        // Extract phone numbers and join with comma (some devices prefer semicolon, but comma is standard for sms uri)
        const phoneNumbers = contacts.map(c => c.phone).join(',');
        
        // Construct sms link
        // Note: iOS uses `sms:number&body=`, Android uses `sms:number?body=`
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        const separator = isIOS ? '&' : '?';
        const smsLink = `sms:${phoneNumbers}${separator}body=${encodeURIComponent(message)}`;

        // Save alert to database
        fetch('/api/alerts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lat, lng })
        }).catch(err => console.error("Failed to save alert", err));

        // Open SMS app
        window.location.href = smsLink;
    }
});
