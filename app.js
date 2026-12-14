(() => {
  const keys = {
    profile: "familylink.profile.v1",
    events: "familylink.events.v1",
    messages: "familylink.messages.v1",
    chat: "familylink.chat.v1",
    language: "familylink.language.v1",
    unlocked: "familylink.unlocked.v1",
    notified: "familylink.notified.v1"
  };
  const authStorageKey = "familylink.auth.v1";
  const localDataKeys = ["profile", "events", "messages", "chat", "notified"];
  const originalKeys = { ...keys };
  const dormantAfterMs = 14 * 24 * 60 * 60 * 1000;
  const copy = {
    en: {
      familyAccess: "FAMILY ACCESS", accessTitle: "Welcome to your family space", accessSubtitle: "Sign in to your family account.",
      accountEmail: "Email address", accountPassword: "Password", signIn: "Sign in", createAccount: "Create account",
      signOut: "Sign out", accountCreated: "Account created. Check your email to confirm it, then sign in.",
      signInError: "Unable to sign in. Check your email and password.", ownerConsole: "OWNER CONSOLE",
      cloudAccessWarning: "Create an individual account. The designated owner account has superuser access; other accounts are family members.",
      manageMembers: "Family member accounts", ownerBadge: "Superuser · Owner",
      memberStatusNote: "Members are active if they’ve used FamilyLink within the past 14 days; otherwise they’re dormant.",
      activeMembers: "Active", dormantMembers: "Dormant", memberEmpty: "No member accounts have signed in yet.",
      roleSuperuser: "Superuser · Owner", roleMember: "Family member", lastSeen: "Last active",
      neverSeen: "No activity recorded", accountRequired: "Sign in to use FamilyLink online.",
      localAccessSubtitle: "Enter your family passcode to continue.",
      accessLabel: "Family passcode", accessContinue: "Continue", accessWarning: "This shared passcode is only a basic entry screen. It does not securely protect information on a public website.",
      accessError: "That passcode doesn’t match. Please try again.", privateLocal: "Private on this device",
      privateCloud: "Accounts, chat, and schedules shared online", syncOnline: "Supabase sync connected",
      heroEyebrow: "YOUR FAMILY, CONNECTED", heroHeadline: "Every family has a story.", heroHeadlineAccent: "Start with yours.",
      heroDescription: "Bring your family roots together in one simple place. Tell us a little about yourself and we’ll map the connections you know.",
      firstStep: "A small first step.", firstStepText: "Your family tree starts with you and the relationships you share.",
      profileStep: "YOUR FAMILY PROFILE", formTitle: "Let’s get to know you", editProfileTitle: "Update your family profile",
      namePlaceholder: "e.g. Alex Morgan", agePlaceholder: "e.g. 28", locationPlaceholder: "City or region",
      fatherPlaceholder: "Add a name", motherPlaceholder: "Add a name", phonePlaceholder: "+country code",
      formSubtitle: "Start with the details you’re comfortable sharing.", yourName: "Your name", yourAge: "Your age",
      whereAreYou: "Where are you?", optional: "OPTIONAL", yourParents: "YOUR PARENTS", fatherName: "Father’s name",
      motherName: "Mother’s name", siblingQuestion: "How many siblings do you have?", onlyChild: "I’m an only child",
      siblingOne: "1 sibling", siblingMany: "{n} siblings", formFootnote: "You can edit your details anytime on this device.",
      mobileNumber: "Mobile number for family texts", smsConsent: "I agree to receive family event texts on this number. I can opt out anytime.",
      profilePicture: "Your profile picture", familyPicture: "Family picture",
      showTree: "Show my family tree", chatEyebrow: "TALK TOGETHER", chatTitle: "Family chat",
      chatOffline: "Online chat not connected", chatNote: "This preview saves chat on this device only. Connect Supabase to share messages online with family members.",
      chatOnline: "Chat connected", chatSendOnline: "Message sent to family chat.",
      chatPlaceholder: "Write a message to your family…", sendChat: "Send message", chatEmpty: "No messages yet. Start a conversation with your family.",
      chatSent: "Message saved on this device only.", chatYou: "You",
      photoNote: "Use JPG, PNG, or WebP. Get permission before uploading other people’s photos.",
      localStorageNote: "This preview saves details on this device only. Location is optional and never detected automatically.",
      createTree: "Create my family tree", saveDetails: "Save family details", requiredError: "Please complete the required fields.",
      imageError: "Choose an image smaller than 5 MB in JPG, PNG, or WebP format.",
      saveError: "We couldn’t save your details on this device. Check your browser’s storage settings and try again.",
      yourFamilySpace: "YOUR FAMILY SPACE", dashboardSubtitle: "A little closer to the people who make you, you.",
      editDetails: "Edit details", treeEyebrow: "WHERE YOUR STORY BEGINS", treeTitle: "Your family tree",
      treeDescription: "Built from the family connections you shared.", yourRoots: "Your roots", justForYou: "JUST FOR YOU",
      yourDetails: "Your details", growStory: "GROW YOUR STORY", moreThanTree: "Family is more than a tree.",
      growStoryText: "Add names as you learn them. Each detail helps make your family story a little more complete.",
      updateDetails: "Update family details", treeMembers: "In your family tree", parentsAdded: "Parents added",
      familyStory: "Your family story", growingTogether: "Growing together", justBeginning: "Just beginning",
      nameLabel: "Name", ageLabel: "Age", locationLabel: "Location", siblingsLabel: "Siblings", mobileLabel: "Mobile",
      notShared: "Not shared", yearsOld: "{n} years old", fatherRole: "Father", motherRole: "Mother",
      siblingRole: "Sibling", youRole: "You", treeEmpty: "Add a parent’s name anytime to grow your tree.",
      upcoming: "STAY IN THE LOOP", familyCalendar: "Family calendar", enableAlerts: "Enable browser alerts",
      calendarNote: "Event times use Africa/Nairobi (UTC+3). Browser alerts only work on this device while the app is open; SMS alerts need an online service setup.",
      eventName: "Event name", eventDate: "Date", eventTime: "Time", addEvent: "Add family event",
      eventEmpty: "No family events yet.", eventAdded: "Event added to this device’s calendar.",
      keepInTouch: "KEEP IN TOUCH", familyMessages: "Family messages", smsNotConnected: "SMS not connected",
      messageNote: "Messages below are saved as drafts on this device; no text is sent until an SMS provider is configured.",
      recipientNumber: "Recipient mobile number", messageText: "Message", sendAt: "Schedule for (Africa/Nairobi)",
      recipientConsent: "I confirm this recipient agreed to receive family texts.", queueMessage: "Save scheduled message",
      messageEmpty: "No scheduled messages.", messageQueued: "Message saved as a local draft; it was not sent.",
      messageQueuedOnline: "Schedule saved in Supabase; it will not send until an SMS provider is configured.",
      familyRecipientList: "Family recipients (comma-separated numbers)", recipientsConsent: "All listed recipients opted in to family texts.",
      saveRecipients: "Save recipients", recipientsSaved: "Recipients saved. SMS is still not connected.",
      pendingSetup: "Scheduled · SMS provider not configured", recipientMissing: "Recipient not added",
      localOnlyFootnote: "Profiles and events stay on this device. Accounts, chat, and schedules sync online; SMS delivery still needs setup.",
      notificationGranted: "Browser alerts are enabled on this device.", notificationDenied: "Browser notifications were not allowed.",
      notificationUnsupported: "This browser does not support notifications.", eventAlert: "Family event coming up",
      startOver: "Start over", startOverConfirm: "Start over and remove the family profile saved on this device?",
      remove: "Remove", privateMessage: "FamilyLink ♡ made for the people who matter",
      footerLine: "Local preview · shared online sync not configured",
      saveProfileError: "We couldn’t save your profile. Check this browser’s storage settings.",
      recipientInvalid: "Enter a valid phone number and confirm the recipient agreed to receive texts.",
      eventInvalid: "Enter an event name, date, and time.", noAddress: "City or region", addAName: "Add a name",
      siblingName: "Sibling {n}’s name", optionalPlaceholder: "Optional", titlePlaceholder: "Birthday, wedding, reunion…",
      recipientPlaceholder: "+254 7xx xxx xxx", detailsUpdated: "Family details saved on this device.",
      startOverError: "We couldn’t remove the saved profile. Please check your browser’s storage settings.",
      eventRemoveLabel: "Remove event", messageRemoveLabel: "Remove scheduled message", familyMemory: "A FAMILY MEMORY",
      editProfile: "Edit family details"
    },
    sw: {
      familyAccess: "UFIKIAJI WA FAMILIA", accessTitle: "Karibu kwenye nafasi ya familia yenu", accessSubtitle: "Ingia kwenye akaunti yako ya familia.",
      accountEmail: "Barua pepe", accountPassword: "Nenosiri", signIn: "Ingia", createAccount: "Fungua akaunti",
      signOut: "Toka", accountCreated: "Akaunti imeundwa. Angalia barua pepe kuthibitisha, kisha uingie.",
      signInError: "Imeshindikana kuingia. Kagua barua pepe na nenosiri.",
      cloudAccessWarning: "Fungua akaunti binafsi. Akaunti iliyoteuliwa kuwa mmiliki ina mamlaka ya juu; akaunti nyingine ni za wanafamilia.",
      ownerConsole: "DASHIBODI YA MMILIKI", manageMembers: "Akaunti za wanafamilia",
      ownerBadge: "Msimamizi mkuu · Mmiliki",
      memberStatusNote: "Mwanachama huwa hai akitumia FamilyLink ndani ya siku 14; la sivyo huainishwa kama aliyelala.",
      activeMembers: "Hai", dormantMembers: "Wamelala", memberEmpty: "Hakuna akaunti ya mwanafamilia iliyoingia bado.",
      roleSuperuser: "Msimamizi mkuu · Mmiliki", roleMember: "Mwanafamilia", lastSeen: "Mara ya mwisho",
      neverSeen: "Hakuna shughuli iliyorekodiwa", accountRequired: "Ingia kutumia FamilyLink mtandaoni.",
      localAccessSubtitle: "Weka nambari ya siri ya familia ili kuendelea.",
      accessLabel: "Nambari ya siri ya familia", accessContinue: "Endelea", accessWarning: "Nambari hii ya pamoja ni kizuizi cha msingi tu. Hailindi taarifa kwa usalama kwenye tovuti ya umma.",
      accessError: "Nambari hiyo si sahihi. Tafadhali jaribu tena.", privateLocal: "Faragha kwenye kifaa hiki",
      privateCloud: "Akaunti, gumzo na ratiba zimeshirikiwa mtandaoni", syncOnline: "Usawazishaji wa Supabase umeunganishwa",
      heroEyebrow: "FAMILIA YENU, PAMOJA", heroHeadline: "Kila familia ina hadithi.", heroHeadlineAccent: "Anza na yako.",
      heroDescription: "Kusanya mizizi ya familia yenu mahali pamoja. Tuambie machache kukuhusu ili tuonyeshe uhusiano unaoujua.",
      firstStep: "Hatua ndogo ya kwanza.", firstStepText: "Mti wa familia yako unaanza na wewe na mahusiano yako.",
      profileStep: "WASIFU WAKO WA FAMILIA", formTitle: "Tufahamu zaidi kukuhusu", editProfileTitle: "Sasisha wasifu wako wa familia",
      namePlaceholder: "mf. Asha Juma", agePlaceholder: "mf. 28", locationPlaceholder: "Mji au eneo",
      fatherPlaceholder: "Ongeza jina", motherPlaceholder: "Ongeza jina", phonePlaceholder: "+nambari ya nchi",
      formSubtitle: "Anza na taarifa unazojisikia kushiriki.", yourName: "Jina lako", yourAge: "Umri wako",
      whereAreYou: "Unaishi wapi?", optional: "SI LAZIMA", yourParents: "WAZAZI WAKO", fatherName: "Jina la baba",
      motherName: "Jina la mama", siblingQuestion: "Una ndugu wangapi?", onlyChild: "Mimi ni mtoto wa pekee",
      siblingOne: "Ndugu 1", siblingMany: "Ndugu {n}", formFootnote: "Unaweza kubadilisha taarifa zako kwenye kifaa hiki wakati wowote.",
      mobileNumber: "Nambari ya simu kwa ujumbe wa familia", smsConsent: "Ninakubali kupokea ujumbe wa matukio ya familia kwenye nambari hii. Ninaweza kujiondoa wakati wowote.",
      profilePicture: "Picha yako ya wasifu", familyPicture: "Picha ya familia",
      showTree: "Onyesha mti wa familia yangu", chatEyebrow: "TUONGEE PAMOJA", chatTitle: "Gumzo la familia",
      chatOffline: "Gumzo la mtandaoni halijaunganishwa", chatNote: "Toleo hili huhifadhi gumzo kwenye kifaa hiki pekee. Unganisha Supabase ili kushiriki ujumbe mtandaoni na wanafamilia.",
      chatOnline: "Gumzo limeunganishwa", chatSendOnline: "Ujumbe umetumwa kwenye gumzo la familia.",
      chatPlaceholder: "Andika ujumbe kwa familia yako…", sendChat: "Tuma ujumbe", chatEmpty: "Bado hakuna ujumbe. Anzisha mazungumzo na familia yako.",
      chatSent: "Ujumbe umehifadhiwa kwenye kifaa hiki pekee.", chatYou: "Wewe",
      photoNote: "Tumia JPG, PNG au WebP. Pata ruhusa kabla ya kuweka picha za watu wengine.",
      localStorageNote: "Toleo hili huhifadhi taarifa kwenye kifaa hiki pekee. Eneo ni hiari na halitambuliwi kiotomatiki.",
      createTree: "Tengeneza mti wangu wa familia", saveDetails: "Hifadhi taarifa za familia", requiredError: "Tafadhali jaza sehemu zinazohitajika.",
      imageError: "Chagua picha ya JPG, PNG au WebP iliyo chini ya MB 5.",
      saveError: "Taarifa hazikuhifadhiwa kwenye kifaa hiki. Kagua mipangilio ya hifadhi ya kivinjari ujaribu tena.",
      yourFamilySpace: "NAFASI YA FAMILIA YENU", dashboardSubtitle: "Karibu zaidi na watu wanaokufanya uwe wewe.",
      editDetails: "Hariri taarifa", treeEyebrow: "HAPA HADITHI YAKO INAPOANZA", treeTitle: "Mti wa familia yako",
      treeDescription: "Umeundwa kutokana na mahusiano ya familia uliyoshiriki.", yourRoots: "Mizizi yako", justForYou: "KWA AJILI YAKO",
      yourDetails: "Taarifa zako", growStory: "PANUA HADITHI YAKO", moreThanTree: "Familia ni zaidi ya mti.",
      growStoryText: "Ongeza majina unapoyajua. Kila taarifa husaidia kukamilisha hadithi ya familia yako.",
      updateDetails: "Sasisha taarifa za familia", treeMembers: "Watu kwenye mti wako", parentsAdded: "Wazazi wameongezwa",
      familyStory: "Hadithi ya familia", growingTogether: "Tunakua pamoja", justBeginning: "Mwanzo tu",
      nameLabel: "Jina", ageLabel: "Umri", locationLabel: "Mahali", siblingsLabel: "Ndugu", mobileLabel: "Simu",
      notShared: "Haijashirikiwa", yearsOld: "miaka {n}", fatherRole: "Baba", motherRole: "Mama",
      siblingRole: "Ndugu", youRole: "Wewe", treeEmpty: "Ongeza jina la mzazi wakati wowote ili kupanua mti wako.",
      upcoming: "PATA TAARIFA", familyCalendar: "Kalenda ya familia", enableAlerts: "Washa arifa za kivinjari",
      calendarNote: "Saa za matukio hutumia Afrika/Nairobi (UTC+3). Arifa za kivinjari hufanya kazi kwenye kifaa hiki tu programu ikiwa wazi; arifa za SMS zinahitaji huduma ya mtandaoni.",
      eventName: "Jina la tukio", eventDate: "Tarehe", eventTime: "Saa", addEvent: "Ongeza tukio la familia",
      eventEmpty: "Bado hakuna matukio ya familia.", eventAdded: "Tukio limeongezwa kwenye kalenda ya kifaa hiki.",
      keepInTouch: "ENDELEA KUWASILIANA", familyMessages: "Ujumbe wa familia", smsNotConnected: "SMS haijaunganishwa",
      messageNote: "Ujumbe hapa umehifadhiwa kama rasimu kwenye kifaa hiki; hautatumwa hadi huduma ya SMS isanidiwe.",
      recipientNumber: "Nambari ya simu ya mpokeaji", messageText: "Ujumbe", sendAt: "Panga kutuma (Afrika/Nairobi)",
      recipientConsent: "Ninathibitisha kuwa mpokeaji amekubali kupokea ujumbe wa familia.", queueMessage: "Hifadhi ujumbe uliopangwa",
      messageEmpty: "Hakuna ujumbe uliopangwa.", messageQueued: "Ujumbe umehifadhiwa kama rasimu kwenye kifaa hiki; haukutumwa.",
      messageQueuedOnline: "Ratiba imehifadhiwa Supabase; haitatumwa hadi huduma ya SMS isanidiwe.",
      familyRecipientList: "Nambari za wanafamilia (tenganisha kwa koma)", recipientsConsent: "Wapokeaji wote wamekubali kupokea ujumbe wa familia.",
      saveRecipients: "Hifadhi wapokeaji", recipientsSaved: "Wapokeaji wamehifadhiwa. SMS bado haijaunganishwa.",
      pendingSetup: "Umepangwa · huduma ya SMS haijaunganishwa", recipientMissing: "Mpokeaji hajaongezwa",
      localOnlyFootnote: "Wasifu na matukio hubaki kwenye kifaa hiki. Akaunti, gumzo na ratiba husawazishwa mtandaoni; SMS bado inahitaji usanidi.",
      notificationGranted: "Arifa za kivinjari zimewashwa kwenye kifaa hiki.", notificationDenied: "Arifa za kivinjari hazikuruhusiwa.",
      notificationUnsupported: "Kivinjari hiki hakiungi mkono arifa.", eventAlert: "Tukio la familia linakaribia",
      startOver: "Anza upya", startOverConfirm: "Anza upya na uondoe wasifu wa familia uliohifadhiwa kwenye kifaa hiki?",
      remove: "Ondoa", privateMessage: "FamilyLink ♡ kwa watu muhimu zaidi",
      footerLine: "Onyesho la ndani · usawazishaji wa mtandaoni haujawekwa",
      saveProfileError: "Wasifu haukuhifadhiwa. Kagua mipangilio ya hifadhi ya kivinjari hiki.",
      recipientInvalid: "Weka nambari sahihi ya simu na uthibitishe kuwa mpokeaji amekubali ujumbe.",
      eventInvalid: "Weka jina, tarehe na saa ya tukio.", noAddress: "Mji au eneo", addAName: "Ongeza jina",
      siblingName: "Jina la ndugu {n}", optionalPlaceholder: "Si lazima", titlePlaceholder: "Siku ya kuzaliwa, harusi, mkutano…",
      recipientPlaceholder: "+255 7xx xxx xxx", detailsUpdated: "Taarifa za familia zimehifadhiwa kwenye kifaa hiki.",
      startOverError: "Wasifu haukuondolewa. Kagua mipangilio ya hifadhi ya kivinjari.",
      eventRemoveLabel: "Ondoa tukio", messageRemoveLabel: "Ondoa ujumbe uliopangwa", familyMemory: "KUMBUKUMBU YA FAMILIA",
      editProfile: "Hariri taarifa za familia"
    }
  };

  const accessScreen = document.querySelector("#access-screen");
  const accessForm = document.querySelector("#access-form");
  const accessError = document.querySelector("#access-error");
  const accessCloudFields = document.querySelector("#access-cloud-fields");
  const accessLocalFields = document.querySelector("#access-local-fields");
  const accountEmail = document.querySelector("#account-email");
  const signOutButton = document.querySelector("#sign-out-button");
  const adminPanel = document.querySelector("#admin-panel");
  const appShell = document.querySelector("#app-shell");
  const profileForm = document.querySelector("#profile-form");
  const welcomeScreen = document.querySelector("#welcome-screen");
  const dashboardScreen = document.querySelector("#dashboard-screen");
  const siblingCountSelect = document.querySelector("#sibling-count");
  const siblingFields = document.querySelector("#sibling-fields");
  const profileError = document.querySelector("#form-error");
  const appStatus = document.querySelector("#app-status");
  const languageToggle = document.querySelector("#language-toggle");
  const accessLanguageToggle = document.querySelector("#access-language-toggle");
  const startOverButton = document.querySelector("#start-over-button");
  const supabaseConfig = window.FAMILYLINK_CONFIG || {};
  const supabaseUrl = typeof supabaseConfig.supabaseUrl === "string"
    ? supabaseConfig.supabaseUrl.replace(/\/+$/, "")
    : "";
  const supabaseReady = /^https:\/\/[^/]+$/.test(supabaseUrl)
    && typeof supabaseConfig.anonKey === "string"
    && supabaseConfig.anonKey.length > 10;
  let language = localStorage.getItem(keys.language) || "en";
  let currentProfile = null;
  let editingProfile = false;
  let cloudChat = null;
  let cloudSchedule = null;
  let cloudSyncRunning = false;
  let cloudSyncTimer = null;
  let memberActivityTimer = null;
  let currentAuth = null;
  let currentMember = null;
  let cloudMembers = [];
  let authRefreshPromise = null;
  let lastCloudError = "";

  function t(key, values) {
    let text = (copy[language] && copy[language][key]) || copy.en[key] || key;
    Object.keys(values || {}).forEach((name) => {
      text = text.replace(`{${name}}`, values[name]);
    });
    return text;
  }

  function readChat() {
    try {
      const messages = readStored(keys.chat, []);
      return Array.isArray(messages) ? messages : [];
    } catch (error) {
      showStatus(t("saveProfileError"), true);
      return [];
    }
  }

  function renderChat() {
    const messages = (cloudChat || readChat())
      .map((message) => ({ ...message, sentAt: message.sentAt || message.created_at }))
      .sort((a, b) => new Date(a.sentAt) - new Date(b.sentAt));
    const list = document.querySelector("#chat-list");
    list.innerHTML = messages.length ? messages.map((message) => `
      <article class="chat-message mine">
        <strong>${escapeHtml(message.sender || t("chatYou"))}</strong>
        <p>${escapeHtml(message.body)}</p>
        <time datetime="${escapeHtml(message.sentAt)}">${escapeHtml(formatDate(message.sentAt))}</time>
      </article>`).join("") : `<p class="chat-empty">${escapeHtml(t("chatEmpty"))}</p>`;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function showStatus(message, isError) {
    appStatus.textContent = message;
    appStatus.classList.toggle("form-error", Boolean(isError));
    appStatus.classList.toggle("notification-status", !isError);
    appStatus.hidden = false;
  }

  function readStored(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  }

  function saveStored(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function applyUserStorage(userId) {
    localDataKeys.forEach((key) => {
      keys[key] = `${originalKeys[key]}.${userId}`;
    });
  }

  function migrateOwnerLocalData() {
    if (!currentAuth || !currentAuth.user) return;
    const migrationKey = `${authStorageKey}.owner-data-migrated.${currentAuth.user.id}`;
    if (localStorage.getItem(migrationKey)) return;
    localDataKeys.forEach((key) => {
      const previousData = localStorage.getItem(originalKeys[key]);
      if (previousData !== null && localStorage.getItem(keys[key]) === null) {
        localStorage.setItem(keys[key], previousData);
      }
    });
    localStorage.setItem(migrationKey, "1");
  }

  function restoreAuthSession() {
    try {
      const stored = localStorage.getItem(authStorageKey);
      currentAuth = stored ? JSON.parse(stored) : null;
      if (currentAuth && currentAuth.user && currentAuth.user.id) {
        applyUserStorage(currentAuth.user.id);
      }
    } catch (error) {
      currentAuth = null;
      localStorage.removeItem(authStorageKey);
    }
  }

  function saveAuthSession(session) {
    currentAuth = {
      access_token: session.access_token,
      refresh_token: session.refresh_token,
      expires_at: session.expires_at || Math.floor(Date.now() / 1000) + Number(session.expires_in || 3600),
      user: session.user
    };
    localStorage.setItem(authStorageKey, JSON.stringify(currentAuth));
    applyUserStorage(currentAuth.user.id);
  }

  function clearAuthSession() {
    localStorage.removeItem(authStorageKey);
    currentAuth = null;
    currentMember = null;
    cloudMembers = [];
    localDataKeys.forEach((key) => { keys[key] = originalKeys[key]; });
  }

  async function authRequest(path, body) {
    const response = await fetch(`${supabaseUrl}/auth/v1/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": supabaseConfig.anonKey
      },
      body: JSON.stringify(body)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.msg || result.message || result.error_description || result.error || t("signInError"));
    }
    return result;
  }

  async function refreshAuthSession() {
    if (!currentAuth || !currentAuth.refresh_token) throw new Error(t("accountRequired"));
    if (!authRefreshPromise) {
      authRefreshPromise = authRequest("token?grant_type=refresh_token", {
        refresh_token: currentAuth.refresh_token
      }).then(saveAuthSession).finally(() => { authRefreshPromise = null; });
    }
    await authRefreshPromise;
  }

  async function getAccessToken() {
    if (!currentAuth || !currentAuth.access_token) throw new Error(t("accountRequired"));
    if (!currentAuth.expires_at || currentAuth.expires_at <= Math.floor(Date.now() / 1000) + 60) {
      await refreshAuthSession();
    }
    return currentAuth.access_token;
  }

  async function familyApi(action, data) {
    if (!supabaseReady) throw new Error("Supabase is not configured in supabase-config.js.");
    const accessToken = await getAccessToken();
    const response = await fetch(`${supabaseUrl}/functions/v1/family-api`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": supabaseConfig.anonKey,
        "Authorization": `Bearer ${accessToken}`
      },
      body: JSON.stringify({ action, ...(data || {}) })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Family service request failed (${response.status}).`);
    return result;
  }

  function renderMembers() {
    const now = Date.now();
    const activeMembers = cloudMembers.filter((member) =>
      member.last_seen_at && now - new Date(member.last_seen_at).getTime() < dormantAfterMs
    );
    const dormantMembers = cloudMembers.length - activeMembers.length;
    document.querySelector("#member-counts").innerHTML = `
      <span class="member-count active-count">${escapeHtml(t("activeMembers"))}: ${activeMembers.length}</span>
      <span class="member-count dormant-count">${escapeHtml(t("dormantMembers"))}: ${dormantMembers}</span>`;
    document.querySelector("#member-list").innerHTML = cloudMembers.length ? cloudMembers.map((member) => {
      const active = member.last_seen_at && now - new Date(member.last_seen_at).getTime() < dormantAfterMs;
      const status = active ? t("activeMembers") : t("dormantMembers");
      const role = member.role === "owner" ? t("roleSuperuser") : t("roleMember");
      const lastSeen = member.last_seen_at ? formatDate(member.last_seen_at) : t("neverSeen");
      return `<article class="member-row">
        <div class="member-main"><strong>${escapeHtml(member.email)}</strong><small>${escapeHtml(role)}</small></div>
        <div class="member-activity"><span class="member-status ${active ? "is-active" : "is-dormant"}">${escapeHtml(status)}</span><small>${escapeHtml(t("lastSeen"))}: ${escapeHtml(lastSeen)}</small></div>
      </article>`;
    }).join("") : `<p class="tool-note">${escapeHtml(t("memberEmpty"))}</p>`;
  }

  async function refreshAdminMembers() {
    if (!currentMember || currentMember.role !== "owner") return;
    try {
      const result = await familyApi("admin_users_list");
      cloudMembers = result.members;
      renderMembers();
    } catch (error) {
      showStatus(error.message || t("saveError"), true);
    }
  }

  async function recordActivity() {
    if (!supabaseReady || !currentAuth || document.visibilityState === "hidden") return;
    try {
      const result = await familyApi("activity_ping");
      currentMember = result.member;
      if (currentMember.role === "owner") await refreshAdminMembers();
    } catch (error) {
      if (error.message !== lastCloudError) showStatus(error.message, true);
      lastCloudError = error.message;
    }
  }

  function setChatConnection(connected) {
    document.querySelector("#chat-status").textContent = t(connected ? "chatOnline" : "chatOffline");
    document.querySelector("#privacy-state").textContent = t(connected ? "privateCloud" : "privateLocal");
    document.querySelector("#sync-status").textContent = t(connected ? "syncOnline" : "footerLine");
  }

  async function syncCloudData() {
    if (!supabaseReady || cloudSyncRunning) return;
    cloudSyncRunning = true;
    try {
      const [chatResult, scheduleResult] = await Promise.all([
        familyApi("chat_list"),
        familyApi("scheduled_list")
      ]);
      cloudChat = chatResult.messages;
      cloudSchedule = scheduleResult.messages;
      setChatConnection(true);
      renderChat();
      renderMessages();
      lastCloudError = "";
      return true;
    } catch (error) {
      setChatConnection(false);
      if (error.message !== lastCloudError) showStatus(error.message, true);
      lastCloudError = error.message;
      return false;
    } finally {
      cloudSyncRunning = false;
    }
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelector("#access-subtitle").textContent = t(supabaseReady ? "accessSubtitle" : "localAccessSubtitle");
    document.querySelector(".access-warning").textContent = t(supabaseReady ? "cloudAccessWarning" : "accessWarning");
    accessCloudFields.hidden = !supabaseReady;
    accessLocalFields.hidden = supabaseReady;
    document.querySelector("#access-email").required = supabaseReady;
    document.querySelector("#access-password").required = supabaseReady;
    document.querySelector("#access-code").required = !supabaseReady;
    languageToggle.textContent = language === "en" ? "Kiswahili" : "English";
    accessLanguageToggle.textContent = language === "en" ? "Kiswahili" : "English";
    languageToggle.setAttribute("aria-label", language === "en" ? "Badilisha lugha" : "Change language");
    languageToggle.setAttribute("aria-pressed", String(language === "sw"));
    document.querySelectorAll("#sibling-count option").forEach((option) => {
      const count = Number(option.value);
      option.textContent = count === 0 ? t("onlyChild") : count === 1 ? t("siblingOne") : t("siblingMany", { n: count });
    });
    document.querySelector("#event-title").placeholder = t("titlePlaceholder");
    document.querySelector("#message-recipient").placeholder = t("recipientPlaceholder");
    document.querySelector("#chat-message").placeholder = t("chatPlaceholder");
    document.querySelector("#name").placeholder = t("namePlaceholder");
    document.querySelector("#age").placeholder = t("agePlaceholder");
    document.querySelector("#location").placeholder = t("locationPlaceholder");
    document.querySelector("#father").placeholder = t("fatherPlaceholder");
    document.querySelector("#mother").placeholder = t("motherPlaceholder");
    document.querySelector("#phone").placeholder = t("phonePlaceholder");
    document.querySelector("#profile-form .primary-button").innerHTML =
      `${t(editingProfile ? "saveDetails" : "createTree")} <span aria-hidden="true">↗</span>`;
    document.querySelector("#form-title").textContent = t(editingProfile ? "editProfileTitle" : "formTitle");
    document.querySelector(".step-label").lastChild.textContent = editingProfile
      ? (language === "en" ? " EDIT DETAILS" : " HARIRI")
      : " 1 OF 1";
    setChatConnection(supabaseReady && cloudChat !== null);
    if (cloudMembers.length) renderMembers();
    if (currentProfile && !dashboardScreen.hidden) renderDashboard(currentProfile);
  }

  function readProfile() {
    try {
      const profile = readStored(keys.profile, null);
      if (profile && Object.prototype.hasOwnProperty.call(profile, "familyPhoto")) {
        delete profile.familyPhoto;
        saveStored(keys.profile, profile);
      }
      return profile;
    } catch (error) {
      showStatus(t("saveProfileError"), true);
      return null;
    }
  }

  function setSiblingFields(count, names) {
    const previousNames = names || Array.from(siblingFields.querySelectorAll("input")).map((input) => input.value);
    siblingFields.innerHTML = "";
    for (let index = 0; index < count; index += 1) {
      const field = document.createElement("div");
      field.className = "field";
      const label = document.createElement("label");
      const input = document.createElement("input");
      const id = `sibling-${index + 1}`;
      label.htmlFor = id;
      label.textContent = t("siblingName", { n: index + 1 });
      input.id = id;
      input.name = "siblingName";
      input.type = "text";
      input.maxLength = 80;
      input.placeholder = t("optionalPlaceholder");
      input.value = previousNames[index] || "";
      field.append(label, input);
      siblingFields.append(field);
    }
  }

  function readImage(file) {
    if (!file) return Promise.resolve(null);
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      return Promise.reject(new Error(t("imageError")));
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error(t("imageError")));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error(t("imageError")));
        image.onload = () => {
          const scale = Math.min(1, 720 / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error(t("imageError")));
            return;
          }
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderPerson(name, role, isYou, photo) {
    const safeName = escapeHtml(name);
    const initials = escapeHtml(name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase());
    const avatar = photo
      ? `<img src="${escapeHtml(photo)}" alt="">`
      : initials;
    return `<article class="person-node${isYou ? " you" : ""}">
      <span class="person-avatar" aria-hidden="true">${avatar}</span>
      <span class="person-name">${safeName}</span>
      <span class="person-role">${escapeHtml(t(role))}</span>
    </article>`;
  }

  function renderTree(profile) {
    const parents = [];
    if (profile.father) parents.push(renderPerson(profile.father, "fatherRole", false));
    if (profile.mother) parents.push(renderPerson(profile.mother, "motherRole", false));
    const children = [
      ...profile.siblings.map((name, index) => renderPerson(name || t("siblingName", { n: index + 1 }), "siblingRole", false)),
      renderPerson(profile.name, "youRole", true, profile.profilePhoto)
    ];
    const parentMarkup = parents.length
      ? `<div class="tree-level parents" aria-label="${escapeHtml(t("yourParents"))}">${parents.join("")}</div>`
      : "";
    const childrenClass = children.length === 1 ? "tree-level children single" : "tree-level children";
    document.querySelector("#family-tree").innerHTML = `${parentMarkup}<div class="${childrenClass}" aria-label="${escapeHtml(t("youRole"))}">${children.join("")}</div>
      ${parents.length === 0 ? `<p class="tree-empty-note">${escapeHtml(t("treeEmpty"))}</p>` : ""}`;
  }

  function renderDashboard(profile) {
    currentProfile = profile;
    welcomeScreen.hidden = true;
    dashboardScreen.hidden = false;
    startOverButton.hidden = false;
    const firstName = profile.name.trim().split(/\s+/)[0];
    const parentCount = [profile.father, profile.mother].filter(Boolean).length;
    const memberCount = profile.siblings.length + 1 + parentCount;
    document.querySelector("#greeting").textContent = `${language === "en" ? "Welcome" : "Karibu"}, ${firstName}`;
    document.querySelector("#summary-grid").innerHTML = `
      <button class="summary-card summary-action" id="show-family-tree" type="button" aria-label="${escapeHtml(t("showTree"))}"><span class="summary-icon" aria-hidden="true">♧</span><div><span class="summary-label">${t("showTree")}</span><span class="summary-value">${memberCount}</span></div></button>
      <article class="summary-card"><span class="summary-icon" aria-hidden="true">⌂</span><div><span class="summary-label">${t("parentsAdded")}</span><span class="summary-value">${parentCount} / 2</span></div></article>
      <article class="summary-card"><span class="summary-icon" aria-hidden="true">✦</span><div><span class="summary-label">${t("familyStory")}</span><span class="summary-value">${profile.siblings.length ? t("growingTogether") : t("justBeginning")}</span></div></article>`;
    renderTree(profile);
    document.querySelector("#detail-avatar").innerHTML = profile.profilePhoto
      ? `<img class="profile-photo" src="${escapeHtml(profile.profilePhoto)}" alt="">`
      : escapeHtml(firstName.slice(0, 1).toUpperCase());
    const details = [
      [t("nameLabel"), profile.name],
      [t("ageLabel"), t("yearsOld", { n: profile.age })],
      [t("locationLabel"), profile.location || t("notShared")],
      [t("siblingsLabel"), String(profile.siblings.length)],
      [t("mobileLabel"), profile.phone || t("notShared")]
    ];
    document.querySelector("#details-list").innerHTML = details.map(([label, value]) => `
      <div class="detail-item"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
    renderEvents();
    renderMessages();
    renderChat();
  }

  function loadIntoForm(profile) {
    editingProfile = true;
    profileForm.elements.name.value = profile.name;
    profileForm.elements.age.value = profile.age;
    profileForm.elements.location.value = profile.location || "";
    profileForm.elements.father.value = profile.father || "";
    profileForm.elements.mother.value = profile.mother || "";
    profileForm.elements.phone.value = profile.phone || "";
    profileForm.elements.smsConsent.checked = Boolean(profile.smsConsent);
    profileForm.elements.profilePhoto.value = "";
    siblingCountSelect.value = String(profile.siblings.length);
    setSiblingFields(profile.siblings.length, profile.siblings);
    welcomeScreen.hidden = false;
    dashboardScreen.hidden = true;
    startOverButton.hidden = false;
    applyLanguage();
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.querySelector("#name").focus({ preventScroll: true });
  }

  function nairobiDateTime(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
    if (!match) return null;
    const [, year, month, day, hour, minute] = match;
    return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour) - 3, Number(minute))).toISOString();
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat(language === "sw" ? "sw-KE" : "en-KE", {
      dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Nairobi"
    }).format(new Date(value));
  }

  function readEvents() {
    try {
      const events = readStored(keys.events, []);
      return Array.isArray(events) ? events : [];
    } catch (error) {
      showStatus(t("saveProfileError"), true);
      return [];
    }
  }

  function renderEvents() {
    const events = readEvents().sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
    const list = document.querySelector("#event-list");
    list.innerHTML = events.length ? events.map((event) => `
      <article class="event-item">
        <div class="event-item-copy"><strong>${escapeHtml(event.title)}</strong><small>${escapeHtml(formatDate(event.startsAt))}</small></div>
        <button class="remove-button" type="button" data-remove-event="${escapeHtml(event.id)}" aria-label="${escapeHtml(t("eventRemoveLabel"))}">${escapeHtml(t("remove"))}</button>
      </article>`).join("") : `<p class="tool-note">${escapeHtml(t("eventEmpty"))}</p>`;
  }

  function defaultMessages() {
    return [
      {
        id: "christmas-2026",
        body: "merry christmas to my beloved family! may this beautiful day bring us happiness,peace,love and blessings. i wish u all wonderful christmas",
        recipient: "",
        sendAt: "2026-12-25T06:00:00.000Z",
        status: "pending"
      },
      {
        id: "new-year-2027",
        body: "happy new year, huu mwaka uwe wa mibaraka kwetu sisi kama wana familia",
        recipient: "",
        sendAt: "2027-01-01T06:00:00.000Z",
        status: "pending"
      }
    ];
  }

  function readMessages() {
    try {
      const messages = readStored(keys.messages, null);
      if (messages === null) {
        const seeded = defaultMessages();
        saveStored(keys.messages, seeded);
        return seeded;
      }
      return Array.isArray(messages) ? messages : [];
    } catch (error) {
      showStatus(t("saveProfileError"), true);
      return [];
    }
  }

  function renderMessages() {
    const messages = (cloudSchedule || readMessages())
      .map((message) => ({ ...message, sendAt: message.sendAt || message.scheduled_for }))
      .sort((a, b) => new Date(a.sendAt) - new Date(b.sendAt));
    const list = document.querySelector("#message-list");
    list.innerHTML = messages.length ? messages.map((message) => `
      <article class="event-item">
        <div class="event-item-copy">
          <strong>${escapeHtml(message.body)}</strong>
          <small>${escapeHtml(formatDate(message.sendAt))} · ${escapeHtml(message.recipient || t("recipientMissing"))}<br>${escapeHtml(t("pendingSetup"))}</small>
          <form class="scheduled-recipient-form" data-message-id="${escapeHtml(message.id)}">
            <label class="sr-only" for="recipients-${escapeHtml(message.id)}">${escapeHtml(t("familyRecipientList"))}</label>
            <input id="recipients-${escapeHtml(message.id)}" name="recipients" type="text" maxlength="512" value="${escapeHtml(message.recipient || "")}" placeholder="${escapeHtml(t("familyRecipientList"))}" required>
            <label class="consent-row"><input name="consent" type="checkbox" required><span>${escapeHtml(t("recipientsConsent"))}</span></label>
            <button class="secondary-button" type="submit">${escapeHtml(t("saveRecipients"))}</button>
          </form>
        </div>
        <button class="remove-button" type="button" data-remove-message="${escapeHtml(message.id)}" aria-label="${escapeHtml(t("messageRemoveLabel"))}">${escapeHtml(t("remove"))}</button>
      </article>`).join("") : `<p class="tool-note">${escapeHtml(t("messageEmpty"))}</p>`;
  }

  function bootApp() {
    appShell.hidden = false;
    accessScreen.hidden = true;
    accountEmail.textContent = currentAuth && currentAuth.user ? currentAuth.user.email : "";
    accountEmail.hidden = !supabaseReady || !currentAuth;
    signOutButton.hidden = !supabaseReady || !currentAuth;
    adminPanel.hidden = !currentMember || currentMember.role !== "owner";
    if (currentMember && currentMember.role === "owner") {
      refreshAdminMembers();
    } else {
      cloudMembers = [];
    }
    const profile = readProfile();
    if (profile) {
      editingProfile = false;
      renderDashboard(profile);
      startOverButton.hidden = false;
    } else {
      welcomeScreen.hidden = false;
      dashboardScreen.hidden = true;
      editingProfile = false;
      applyLanguage();
    }
    renderMessages();
    window.setInterval(checkEventReminders, 60 * 1000);
    checkEventReminders();
    if (supabaseReady) {
      setChatConnection(false);
      syncCloudData();
      if (!cloudSyncTimer) cloudSyncTimer = window.setInterval(syncCloudData, 15000);
      if (!memberActivityTimer) memberActivityTimer = window.setInterval(recordActivity, 5 * 60 * 1000);
    } else {
      setChatConnection(false);
    }
  }

  function checkEventReminders() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const now = Date.now();
    let notified;
    try {
      notified = readStored(keys.notified, []);
    } catch (error) {
      return;
    }
    readEvents().forEach((event) => {
      const difference = new Date(event.startsAt).getTime() - now;
      if (difference > 0 && difference <= 10 * 60 * 1000 && !notified.includes(event.id)) {
        new Notification(t("eventAlert"), { body: `${event.title} · ${formatDate(event.startsAt)}` });
        notified.push(event.id);
      }
    });
    try {
      saveStored(keys.notified, notified);
    } catch (error) {
      showStatus(t("saveProfileError"), true);
    }
  }

  function toggleLanguage() {
    language = language === "en" ? "sw" : "en";
    try {
      localStorage.setItem(keys.language, language);
    } catch (error) {
      showStatus(t("saveProfileError"), true);
    }
    applyLanguage();
  }
  languageToggle.addEventListener("click", toggleLanguage);
  accessLanguageToggle.addEventListener("click", toggleLanguage);

  accessForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      if (supabaseReady) {
        const action = event.submitter && event.submitter.dataset.authAction;
        const isSignUp = action === "sign_up";
        const email = accessForm.elements.email.value.trim().toLowerCase();
        const password = accessForm.elements.password.value;
        const result = await authRequest(
          isSignUp ? "signup" : "token?grant_type=password",
          { email, password }
        );
        if (!result.access_token || !result.user) {
          accessError.textContent = t("accountCreated");
          accessError.hidden = false;
          return;
        }
        saveAuthSession(result);
        const account = await familyApi("account_profile");
        currentMember = account.member;
        if (currentMember.role === "owner") migrateOwnerLocalData();
      } else {
        const passcode = accessForm.elements.passcode.value;
        if (passcode !== "2026") throw new Error(t("accessError"));
        sessionStorage.setItem(keys.unlocked, passcode);
      }
    } catch (error) {
      accessError.textContent = error.message || t("signInError");
      accessError.hidden = false;
      const failedField = supabaseReady ? accessForm.elements.password : accessForm.elements.passcode;
      failedField.select();
      return;
    }
    accessError.hidden = true;
    bootApp();
  });

  signOutButton.addEventListener("click", () => {
    clearAuthSession();
    if (cloudSyncTimer) window.clearInterval(cloudSyncTimer);
    if (memberActivityTimer) window.clearInterval(memberActivityTimer);
    cloudSyncTimer = null;
    memberActivityTimer = null;
    appShell.hidden = true;
    accessScreen.hidden = false;
    accessForm.reset();
    accessError.hidden = true;
    adminPanel.hidden = true;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") recordActivity();
  });

  document.querySelector("#chat-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || !currentProfile) return;
    try {
      if (supabaseReady) {
        const result = await familyApi("chat_send", {
          sender: currentProfile.name,
          body: form.elements.message.value.trim()
        });
        cloudChat = [...(cloudChat || []), result.message];
        renderChat();
        await syncCloudData();
        showStatus(t("chatSendOnline"), false);
      } else {
        const messages = readChat();
        messages.push({
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          sender: currentProfile.name,
          body: form.elements.message.value.trim(),
          sentAt: new Date().toISOString()
        });
        saveStored(keys.chat, messages);
        showStatus(t("chatSent"), false);
      }
      form.reset();
      renderChat();
    } catch (error) {
      showStatus(error.message || t("saveError"), true);
    }
  });

  siblingCountSelect.addEventListener("change", () => setSiblingFields(Number(siblingCountSelect.value)));

  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    profileError.hidden = true;
    if (!profileForm.reportValidity()) return;
    const submitButton = profileForm.querySelector(".primary-button");
    submitButton.disabled = true;
    try {
      const previous = currentProfile || {};
      const profilePhoto = await readImage(profileForm.elements.profilePhoto.files[0]);
      const profile = {
        name: profileForm.elements.name.value.trim(),
        age: Number(profileForm.elements.age.value),
        location: profileForm.elements.location.value.trim(),
        father: profileForm.elements.father.value.trim(),
        mother: profileForm.elements.mother.value.trim(),
        phone: profileForm.elements.phone.value.trim(),
        smsConsent: profileForm.elements.smsConsent.checked,
        profilePhoto: profilePhoto || previous.profilePhoto || null,
        siblings: Array.from(siblingFields.querySelectorAll("input"), (input) => input.value.trim())
      };
      saveStored(keys.profile, profile);
      currentProfile = profile;
      editingProfile = false;
      renderDashboard(profile);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      profileError.textContent = error.message || t("saveError");
      profileError.hidden = false;
    } finally {
      submitButton.disabled = false;
    }
  });

  document.querySelector("#edit-profile-button").addEventListener("click", () => {
    if (currentProfile) loadIntoForm(currentProfile);
  });
  document.querySelector("#add-sibling-button").addEventListener("click", () => {
    if (currentProfile) loadIntoForm(currentProfile);
  });
  document.querySelector("#summary-grid").addEventListener("click", (event) => {
    if (!event.target.closest("#show-family-tree")) return;
    document.querySelector("#tree-title").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  startOverButton.addEventListener("click", () => {
    if (!window.confirm(t("startOverConfirm"))) return;
    try {
      localStorage.removeItem(keys.profile);
      currentProfile = null;
      editingProfile = false;
      profileForm.reset();
      siblingFields.innerHTML = "";
      profileError.hidden = true;
      startOverButton.hidden = true;
      dashboardScreen.hidden = true;
      welcomeScreen.hidden = false;
      applyLanguage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      showStatus(t("startOverError"), true);
    }
  });

  document.querySelector("#event-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const startsAt = nairobiDateTime(`${form.elements.date.value}T${form.elements.time.value}`);
    if (!startsAt) {
      showStatus(t("eventInvalid"), true);
      return;
    }
    try {
      const events = readEvents();
      events.push({
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        title: form.elements.title.value.trim(),
        startsAt
      });
      saveStored(keys.events, events);
      form.reset();
      form.elements.time.value = "09:00";
      renderEvents();
      showStatus(t("eventAdded"), false);
    } catch (error) {
      showStatus(t("saveError"), true);
    }
  });

  document.querySelector("#event-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-event]");
    if (!button) return;
    try {
      const events = readEvents().filter((item) => item.id !== button.dataset.removeEvent);
      saveStored(keys.events, events);
      renderEvents();
    } catch (error) {
      showStatus(t("saveError"), true);
    }
  });

  document.querySelector("#message-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const recipient = form.elements.recipient.value.trim();
    const digits = recipient.replace(/\D/g, "");
    if (!/^\+?[0-9()\-\s]{8,24}$/.test(recipient) || digits.length < 8 || !form.elements.recipientConsent.checked) {
      showStatus(t("recipientInvalid"), true);
      return;
    }
    const sendAt = nairobiDateTime(form.elements.sendAt.value);
    if (!sendAt) {
      showStatus(t("recipientInvalid"), true);
      return;
    }
    try {
      if (supabaseReady) {
        const result = await familyApi("scheduled_create", {
          body: form.elements.body.value.trim(),
          recipient,
          scheduled_for: sendAt,
          recipient_consent: form.elements.recipientConsent.checked
        });
        cloudSchedule = [...(cloudSchedule || []), result.message];
        renderMessages();
        await syncCloudData();
      } else {
        const messages = readMessages();
        messages.push({
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          body: form.elements.body.value.trim(),
          recipient,
          sendAt,
          status: "pending"
        });
        saveStored(keys.messages, messages);
      }
      form.reset();
      renderMessages();
      showStatus(t(supabaseReady ? "messageQueuedOnline" : "messageQueued"), false);
    } catch (error) {
      showStatus(error.message || t("saveError"), true);
    }
  });

  document.querySelector("#message-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-remove-message]");
    if (!button) return;
    try {
      if (supabaseReady) {
        await familyApi("scheduled_delete", { id: button.dataset.removeMessage });
        await syncCloudData();
      } else {
        const messages = readMessages().filter((item) => item.id !== button.dataset.removeMessage);
        saveStored(keys.messages, messages);
      }
      renderMessages();
    } catch (error) {
      showStatus(error.message || t("saveError"), true);
    }
  });

  document.querySelector("#message-list").addEventListener("submit", async (event) => {
    const form = event.target.closest(".scheduled-recipient-form");
    if (!form) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    const recipients = form.elements.recipients.value.split(",").map((number) => number.trim()).filter(Boolean);
    const validPhone = (number) => {
      const digits = number.replace(/\D/g, "");
      return /^\+?[0-9()\-\s]{8,24}$/.test(number) && digits.length >= 8;
    };
    if (!recipients.length || recipients.length > 20 || !recipients.every(validPhone) || !form.elements.consent.checked) {
      showStatus(t("recipientInvalid"), true);
      return;
    }
    try {
      const id = form.dataset.messageId;
      const recipient = recipients.join(", ");
      if (supabaseReady) {
        await familyApi("scheduled_recipients", {
          id,
          recipient,
          recipient_consent: form.elements.consent.checked
        });
        await syncCloudData();
      } else {
        const messages = readMessages().map((message) => message.id === id ? { ...message, recipient } : message);
        saveStored(keys.messages, messages);
        renderMessages();
      }
      showStatus(t("recipientsSaved"), false);
    } catch (error) {
      showStatus(error.message || t("saveError"), true);
    }
  });

  document.querySelector("#enable-notifications").addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showStatus(t("notificationUnsupported"), true);
      return;
    }
    const permission = await Notification.requestPermission();
    showStatus(permission === "granted" ? t("notificationGranted") : t("notificationDenied"), permission !== "granted");
  });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (!copy.en[key]) throw new Error(`Missing English translation for ${key}`);
    if (!copy.sw[key]) throw new Error(`Missing Kiswahili translation for ${key}`);
  });

  try {
    if (supabaseReady) restoreAuthSession();
  } catch (error) {
    accessScreen.hidden = false;
  }
  applyLanguage();
  if (supabaseReady && currentAuth) {
    (async () => {
      try {
        const account = await familyApi("account_profile");
        currentMember = account.member;
        if (currentMember.role === "owner") migrateOwnerLocalData();
        bootApp();
      } catch (error) {
        clearAuthSession();
        appShell.hidden = true;
        accessScreen.hidden = false;
        accessError.textContent = error.message || t("signInError");
        accessError.hidden = false;
      }
    })();
  } else if (!supabaseReady) {
    try {
      if (sessionStorage.getItem(keys.unlocked)) bootApp();
    } catch (error) {
      accessScreen.hidden = false;
    }
  }
})();
