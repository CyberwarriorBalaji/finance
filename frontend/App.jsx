const { useState, useEffect } = React;

const SUPABASE_URL = "https://vyvfmrnfkwknijcmoqio.supabase.co";
// IMPORTANT: Use your PUBLIC / ANON key (starts with sb_publishable_... or eyJ...)
// Never put your sb_secret_... key in frontend code!
const SUPABASE_ANON_KEY = "sb_publishable_igPNodeWfySdSiJcjDchlQ_ORiUrAmV";

// Backend API URL for custom Gmail OTP password reset (http://localhost:3000 for local, or your deployed Render/Railway URL)
const API_BASE = "https://finance-9v8m.onrender.com";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const TRANSLATIONS = {
  en: {
    appTitle: "FinControlPro",
    signInSubtitle: "Sign in to your account",
    signUpSubtitle: "Create an account (min 6-char password)",
    otpSubtitle: "Sign in using a one-time OTP sent to your email",
    resetSubtitle: "Enter the 6-digit OTP sent to your email and set a new password",
    fullName: "Full Name",
    mobilePlaceholder: "Mobile Number (e.g. +91 9876543210)",
    emailPlaceholder: "Email address",
    passwordPlaceholder: "Password (min 6 characters)",
    newPasswordPlaceholder: "New Password (min 6 characters)",
    otpCodePlaceholder: "Enter 6-digit OTP code",
    loginBtn: "Log In",
    signUpBtn: "Sign Up",
    sendOtpBtn: "Send OTP",
    verifyOtpBtn: "Verify OTP & Log In",
    verifyResetBtn: "Verify OTP & Change Password",
    resendOtpBtn: "Resend OTP",
    backToLogin: "Back to Login",
    passwordTab: "Password Login",
    otpTab: "Email OTP",
    forgotPassword: "Forgot password?",
    haveAccount: "Already have an account? Log in",
    needAccount: "Need an account? Sign up",
    enterEmailFirst: "Please enter your email address first.",
    otpSentMsg: "OTP sent! Please check your email (Inbox and Spam/Junk folder).",
    resetOtpSentMsg: "6-digit OTP sent from our mail ID! Check Inbox and Spam.",
    passwordUpdatedMsg: "Password updated! You can now log in.",
    signUpSuccessMsg: "Sign-up successful! Please check your email (Inbox and Spam/Junk folder) for the verification link or OTP.",
    loggedInAs: "Logged in as",
    adminBadge: "Admin",
    myDashboard: "My Dashboard",
    adminPanel: "Admin Panel",
    logOut: "Log Out",
    exportCsv: "Download CSV",
    exportAllCsv: "Download All Customer Data (CSV)",
    registeredProfiles: "Registered Profiles",
    emailCol: "Email",
    mobileCol: "Mobile",
    roleCol: "Role",
    userIdCol: "User ID",
    noProfiles: "No profiles found.",
    saveMobileBtn: "Save Mobile",
    mobileSavedMsg: "Mobile number updated!",
    deleteUserBtn: "Delete User",
    confirmDeleteUser: "Are you sure you want to delete this user and all their transactions?",
    balance: "Balance",
    allUsersBalance: "All Users Balance",
    income: "Income",
    allUsersIncome: "All Users Income",
    expenses: "Expenses",
    allUsersExpenses: "All Users Expenses",
    descriptionPlaceholder: "Description",
    amountPlaceholder: "Amount",
    addBtn: "Add",
    descriptionCol: "Description",
    typeCol: "Type",
    amountCol: "Amount",
    actionCol: "Action",
    deleteBtn: "Delete",
    readOnly: "Read-only",
    noTransactions: "No transactions yet.",
    incomeOption: "Income",
    expenseOption: "Expense",
    switchLang: "தமிழ்"
  },
  ta: {
    appTitle: "FinControlPro",
    signInSubtitle: "உங்கள் கணக்கில் உள்நுழையவும்",
    signUpSubtitle: "புதிய கணக்கை உருவாக்கவும் (குறைந்தது 6 எழுத்துகள்)",
    otpSubtitle: "மின்னஞ்சல் மூலம் OTP பெற்று உள்நுழையவும்",
    resetSubtitle: "மின்னஞ்சலில் வந்த 6 இலக்க OTP குறியீட்டை உள்ளிட்டு புதிய கடவுச்சொல்லை அமைக்கவும்",
    fullName: "முழுப் பெயர்",
    mobilePlaceholder: "கைபேசி எண் (எ.கா. +91 9876543210)",
    emailPlaceholder: "மின்னஞ்சல் முகவரி",
    passwordPlaceholder: "கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)",
    newPasswordPlaceholder: "புதிய கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)",
    otpCodePlaceholder: "6 இலக்க OTP குறியீட்டை உள்ளிடவும்",
    loginBtn: "உள்நுழைக",
    signUpBtn: "பதிவு செய்க",
    sendOtpBtn: "OTP அனுப்பு",
    verifyOtpBtn: "OTP சரிபார்த்து உள்நுழைக",
    verifyResetBtn: "OTP சரிபார்த்து கடவுச்சொல்லை மாற்று",
    resendOtpBtn: "மீண்டும் OTP அனுப்பு",
    backToLogin: "உள்நுழைவுப் பக்கத்திற்குத் திரும்பு",
    passwordTab: "கடவுச்சொல்",
    otpTab: "மின்னஞ்சல் OTP",
    forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா?",
    haveAccount: "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக",
    needAccount: "கணக்கு இல்லையா? பதிவு செய்க",
    enterEmailFirst: "முதலில் உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
    otpSentMsg: "OTP அனுப்பப்பட்டது! உங்கள் மின்னஞ்சல் (Inbox மற்றும் Spam/Junk கோப்புறையை) பார்க்கவும்.",
    resetOtpSentMsg: "6 இலக்க OTP அனுப்பப்பட்டது! Inbox மற்றும் Spam கோப்புறையைப் பார்க்கவும்.",
    passwordUpdatedMsg: "கடவுச்சொல் புதுப்பிக்கப்பட்டது! இப்போது உள்நுழையலாம்.",
    signUpSuccessMsg: "பதிவு வெற்றி! சரிபார்ப்பு இணைப்பு அல்லது OTP-க்கு உங்கள் மின்னஞ்சலை (Inbox மற்றும் Spam/Junk) பார்க்கவும்.",
    loggedInAs: "உள்நுழைந்துள்ளவர்:",
    adminBadge: "நிர்வாகி",
    myDashboard: "என் டாஷ்போர்டு",
    adminPanel: "நிர்வாக குழு",
    logOut: "வெளியேறு",
    exportCsv: "CSV பதிவிறக்கம்",
    exportAllCsv: "அனைத்து வாடிக்கையாளர் தரவையும் பதிவிறக்கு (CSV)",
    registeredProfiles: "பதிவு செய்யப்பட்ட கணக்குகள்",
    emailCol: "மின்னஞ்சல்",
    mobileCol: "கைபேசி எண்",
    roleCol: "பங்கு",
    userIdCol: "பயனர் ஐடி",
    noProfiles: "கணக்குகள் எதுவும் இல்லை.",
    saveMobileBtn: "சேமி",
    mobileSavedMsg: "கைபேசி எண் புதுப்பிக்கப்பட்டது!",
    deleteUserBtn: "பயனரை நீக்கு",
    confirmDeleteUser: "இந்தப் பயனரையும் அவருடைய அனைத்துப் பரிவர்த்தனைகளையும் நீக்க விரும்புகிறீர்களா?",
    balance: "இருப்பு",
    allUsersBalance: "அனைத்து பயனர்களின் இருப்பு",
    income: "வருமானம்",
    allUsersIncome: "அனைத்து பயனர்களின் வருமானம்",
    expenses: "செலவுகள்",
    allUsersExpenses: "அனைத்து பயனர்களின் செலவுகள்",
    descriptionPlaceholder: "விவரம்",
    amountPlaceholder: "தொகை",
    addBtn: "சேர்",
    descriptionCol: "விவரம்",
    typeCol: "வகை",
    amountCol: "தொகை",
    actionCol: "செயல்",
    deleteBtn: "நீக்கு",
    readOnly: "படிக்க மட்டும்",
    noTransactions: "பரிவர்த்தனைகள் எதுவும் இல்லை.",
    incomeOption: "வருமானம்",
    expenseOption: "செலவு",
    switchLang: "English"
  }
};

function App() {
  const [lang, setLang] = useState("en");
  const t = TRANSLATIONS[lang];

  const [session, setSession] = useState(null);
  const [role, setRole] = useState("user");
  const [authMode, setAuthMode] = useState("password"); // 'password' | 'otp' | 'reset'
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [profileMobile, setProfileMobile] = useState("");
  const [mobileMsg, setMobileMsg] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [authMsg, setAuthMsg] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [allProfiles, setAllProfiles] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        ensureAndFetchProfile(session.user);
        fetchTransactions();
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        ensureAndFetchProfile(session.user);
        fetchTransactions();
      } else {
        setTransactions([]);
        setAllProfiles([]);
        setRole("user");
        setProfileMobile("");
        setShowAdmin(false);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function ensureAndFetchProfile(user) {
    const { data } = await supabase
      .from("profiles")
      .select("role, mobile")
      .eq("id", user.id)
      .single();

    if (data) {
      setRole(data.role || "user");
      setProfileMobile(data.mobile || user.user_metadata?.mobile || "");
      if (data.role === "admin") fetchAllProfiles();
    } else {
      const initialMobile = user.user_metadata?.mobile || "";
      await supabase.from("profiles").upsert({
        id: user.id,
        email: user.email,
        mobile: initialMobile,
        role: "user"
      });
      setRole("user");
      setProfileMobile(initialMobile);
    }
  }

  async function fetchAllProfiles() {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setAllProfiles(data);
  }

  async function handleSaveMobile(e) {
    e.preventDefault();
    if (!session) return;
    setMobileMsg("");
    const { error } = await supabase
      .from("profiles")
      .update({ mobile: profileMobile.trim() })
      .eq("id", session.user.id);
    if (!error) {
      setMobileMsg(t.mobileSavedMsg);
      setTimeout(() => setMobileMsg(""), 3000);
      if (role === "admin") fetchAllProfiles();
    } else {
      setMobileMsg(error.message);
    }
  }

  async function handleDeleteUser(userId) {
    if (!window.confirm(t.confirmDeleteUser)) return;
    await supabase.from("transactions").delete().eq("user_id", userId);
    const { error } = await supabase.from("profiles").delete().eq("id", userId);
    if (!error) {
      fetchAllProfiles();
      fetchTransactions();
    } else {
      alert(error.message);
    }
  }

  async function handleAuth(e) {
    e.preventDefault();
    setAuthMsg("");
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, mobile: mobile.trim() } }
      });
      setAuthMsg(error ? error.message : t.signUpSuccessMsg);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setAuthMsg(error.message);
    }
  }

  async function handleSendOtp(e) {
    if (e) e.preventDefault();
    if (!email) {
      setAuthMsg(t.enterEmailFirst);
      return;
    }
    setAuthMsg("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true }
    });
    if (error) {
      setAuthMsg(error.message);
    } else {
      setOtpSent(true);
      setAuthMsg(t.otpSentMsg);
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    setAuthMsg("");
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otpToken.trim(),
      type: "email"
    });
    if (error) setAuthMsg(error.message);
  }

  async function handleForgotPassword() {
    if (!email) {
      setAuthMsg(t.enterEmailFirst);
      return;
    }
    setAuthMsg("");
    try {
      const res = await fetch(`${API_BASE}/api/send-reset-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthMsg(data.error || "Failed to send OTP.");
      } else {
        setAuthMode("reset");
        setAuthMsg(t.resetOtpSentMsg);
      }
    } catch {
      setAuthMsg("Could not reach the backend server.");
    }
  }

  async function handleVerifyResetOtp(e) {
    e.preventDefault();
    setAuthMsg("");
    try {
      const res = await fetch(`${API_BASE}/api/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: resetOtp, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthMsg(data.error || "Invalid OTP.");
      } else {
        setAuthMsg(t.passwordUpdatedMsg);
        setAuthMode("password");
        setResetOtp("");
        setNewPassword("");
      }
    } catch {
      setAuthMsg("Could not reach the backend server.");
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  async function fetchTransactions() {
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setTransactions(data);
  }

  async function addTransaction(e) {
    e.preventDefault();
    if (!title || !amount || !session) return;
    const { error } = await supabase.from("transactions").insert([{
      user_id: session.user.id,
      title,
      amount: parseFloat(amount),
      type
    }]);
    if (!error) {
      setTitle("");
      setAmount("");
      fetchTransactions();
    }
  }

  async function deleteTransaction(id) {
    await supabase.from("transactions").delete().eq("id", id);
    fetchTransactions();
  }

  function downloadCsv(rows, filename) {
    const csvEscape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const profileMap = {};
    allProfiles.forEach(p => { profileMap[p.id] = p; });

    const headers = ["ID", "User ID", "User Email", "Mobile", "Description", "Type", "Amount", "Created At"];
    const lines = [headers.join(",")];
    rows.forEach(tx => {
      const prof = profileMap[tx.user_id];
      lines.push([
        csvEscape(tx.id),
        csvEscape(tx.user_id),
        csvEscape(prof?.email || session?.user?.email || ""),
        csvEscape(prof?.mobile || profileMobile || ""),
        csvEscape(tx.title),
        csvEscape(tx.type),
        csvEscape(tx.amount),
        csvEscape(tx.created_at)
      ].join(","));
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const displayedTransactions =
    role === "admin" && showAdmin
      ? transactions
      : transactions.filter(tx => tx.user_id === session?.user?.id);

  const totalIncome = displayedTransactions.filter(tx => tx.type === "income").reduce((s, tx) => s + Number(tx.amount), 0);
  const totalExpense = displayedTransactions.filter(tx => tx.type === "expense").reduce((s, tx) => s + Number(tx.amount), 0);
  const balance = totalIncome - totalExpense;

  const LangToggle = () => (
    <button
      type="button"
      onClick={() => setLang(lang === "en" ? "ta" : "en")}
      className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg hover:bg-slate-100 text-slate-700"
    >
      {t.switchLang}
    </button>
  );

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold text-indigo-600">{t.appTitle}</h1>
            <LangToggle />
          </div>
          <p className="text-sm text-slate-500 mb-5">
            {authMode === "reset"
              ? t.resetSubtitle
              : authMode === "otp"
                ? t.otpSubtitle
                : isSignUp
                  ? t.signUpSubtitle
                  : t.signInSubtitle}
          </p>

          {authMode !== "reset" && (
            <div className="flex gap-2 mb-5 bg-slate-100 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => { setAuthMode("password"); setAuthMsg(""); }}
                className={`flex-1 py-1.5 text-sm font-medium rounded-md transition ${authMode === "password" ? "bg-white shadow text-indigo-600" : "text-slate-600"}`}
              >
                {t.passwordTab}
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode("otp"); setIsSignUp(false); setAuthMsg(""); }}
                className={`flex-1 py-1.5 text-sm font-medium rounded-md transition ${authMode === "otp" ? "bg-white shadow text-indigo-600" : "text-slate-600"}`}
              >
                {t.otpTab}
              </button>
            </div>
          )}

          {authMode === "reset" ? (
            <form onSubmit={handleVerifyResetOtp} className="space-y-4">
              <input
                type="text"
                placeholder={t.otpCodePlaceholder}
                value={resetOtp}
                onChange={e => setResetOtp(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-lg text-center tracking-widest text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="password"
                placeholder={t.newPasswordPlaceholder}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
              >
                {t.verifyResetBtn}
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode("password"); setAuthMsg(""); }}
                className="w-full text-sm text-slate-500 hover:underline"
              >
                {t.backToLogin}
              </button>
            </form>
          ) : authMode === "password" ? (
            <>
              <form onSubmit={handleAuth} className="space-y-4">
                {isSignUp && (
                  <>
                    <input
                      type="text"
                      placeholder={t.fullName}
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="tel"
                      placeholder={t.mobilePlaceholder}
                      value={mobile}
                      onChange={e => setMobile(e.target.value)}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </>
                )}
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="password"
                  placeholder={t.passwordPlaceholder}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  {isSignUp ? t.signUpBtn : t.loginBtn}
                </button>
              </form>

              {!isSignUp && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="w-full mt-2 text-sm text-slate-500 hover:text-indigo-600 hover:underline"
                >
                  {t.forgotPassword}
                </button>
              )}

              <button
                onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(""); }}
                className="w-full mt-4 text-sm text-indigo-600 hover:underline"
              >
                {isSignUp ? t.haveAccount : t.needAccount}
              </button>
            </>
          ) : (
            <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="space-y-4">
              <input
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {otpSent && (
                <input
                  type="text"
                  placeholder={t.otpCodePlaceholder}
                  value={otpToken}
                  onChange={e => setOtpToken(e.target.value)}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 tracking-widest text-center text-lg"
                />
              )}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
              >
                {otpSent ? t.verifyOtpBtn : t.sendOtpBtn}
              </button>
              {otpSent && (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="w-full text-sm text-indigo-600 hover:underline"
                >
                  {t.resendOtpBtn}
                </button>
              )}
            </form>
          )}

          {authMsg && <p className="mt-4 text-sm text-center text-rose-600">{authMsg}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-4xl mx-auto p-6">
      <header className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-indigo-600">{t.appTitle}</h1>
            {role === "admin" && (
              <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full">
                {t.adminBadge}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500">{t.loggedInAs} {session.user.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LangToggle />
          <button
            onClick={() => downloadCsv(
              displayedTransactions,
              role === "admin" && showAdmin ? "fincontrolpro_all_customers.csv" : "fincontrolpro_my_data.csv"
            )}
            className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium"
          >
            {role === "admin" && showAdmin ? t.exportAllCsv : t.exportCsv}
          </button>
          {role === "admin" && (
            <button
              onClick={() => setShowAdmin(!showAdmin)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium border border-indigo-200"
            >
              {showAdmin ? t.myDashboard : t.adminPanel}
            </button>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-sm font-medium"
          >
            {t.logOut}
          </button>
        </div>
      </header>

      {!showAdmin && (
        <form onSubmit={handleSaveMobile} className="bg-white p-4 rounded-xl shadow-sm border mb-6 flex flex-wrap items-center gap-3">
          <label className="text-sm font-medium text-slate-600">{t.mobileCol}:</label>
          <input
            type="tel"
            placeholder={t.mobilePlaceholder}
            value={profileMobile}
            onChange={e => setProfileMobile(e.target.value)}
            className="flex-1 min-w-[200px] px-3 py-1.5 border rounded-lg text-sm"
          />
          <button type="submit" className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-medium">
            {t.saveMobileBtn}
          </button>
          {mobileMsg && <span className="text-xs text-emerald-600 font-medium">{mobileMsg}</span>}
        </form>
      )}

      {role === "admin" && showAdmin && (
        <div className="bg-white rounded-xl shadow-sm border mb-8 overflow-x-auto">
          <div className="p-4 bg-indigo-50 border-b font-semibold text-indigo-700">
            {t.adminPanel} — {t.registeredProfiles} ({allProfiles.length})
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="p-3">{t.emailCol}</th>
                <th className="p-3">{t.mobileCol}</th>
                <th className="p-3">{t.roleCol}</th>
                <th className="p-3 text-right">{t.actionCol}</th>
              </tr>
            </thead>
            <tbody>
              {allProfiles.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="p-3">{p.email}</td>
                  <td className="p-3 text-slate-600">{p.mobile || "—"}</td>
                  <td className="p-3 uppercase text-xs font-semibold">{p.role}</td>
                  <td className="p-3 text-right">
                    {p.id !== session.user.id ? (
                      <button
                        onClick={() => handleDeleteUser(p.id)}
                        className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded text-xs font-medium"
                      >
                        {t.deleteUserBtn}
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">You</span>
                    )}
                  </td>
                </tr>
              ))}
              {allProfiles.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-slate-400">{t.noProfiles}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-sm text-slate-500">{showAdmin ? t.allUsersBalance : t.balance}</p>
          <p className="text-2xl font-bold text-slate-900">₹{balance.toFixed(2)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-sm text-slate-500">{showAdmin ? t.allUsersIncome : t.income}</p>
          <p className="text-2xl font-bold text-emerald-600">₹{totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-sm text-slate-500">{showAdmin ? t.allUsersExpenses : t.expenses}</p>
          <p className="text-2xl font-bold text-rose-600">₹{totalExpense.toFixed(2)}</p>
        </div>
      </div>

      {!showAdmin && (
        <form onSubmit={addTransaction} className="bg-white p-5 rounded-xl shadow-sm border mb-8 flex flex-wrap gap-3">
          <input
            type="text"
            placeholder={t.descriptionPlaceholder}
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            className="flex-1 min-w-[160px] px-3 py-2 border rounded-lg"
          />
          <input
            type="number"
            step="0.01"
            placeholder={t.amountPlaceholder}
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
            className="w-32 px-3 py-2 border rounded-lg"
          />
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="px-3 py-2 border rounded-lg bg-white"
          >
            <option value="income">{t.incomeOption}</option>
            <option value="expense">{t.expenseOption}</option>
          </select>
          <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium">
            {t.addBtn}
          </button>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-3">{t.descriptionCol}</th>
              <th className="p-3">{t.typeCol}</th>
              <th className="p-3 text-right">{t.amountCol}</th>
              <th className="p-3 text-right">{t.actionCol}</th>
            </tr>
          </thead>
          <tbody>
            {displayedTransactions.map(tx => (
              <tr key={tx.id} className="border-t">
                <td className="p-3 font-medium">{tx.title}</td>
                <td className="p-3">{tx.type === "income" ? t.incomeOption : t.expenseOption}</td>
                <td className={`p-3 text-right font-semibold ${tx.type === "income" ? "text-emerald-600" : "text-rose-600"}`}>
                  {tx.type === "income" ? "+" : "-"}₹{Number(tx.amount).toFixed(2)}
                </td>
                <td className="p-3 text-right">
                  {tx.user_id === session.user.id || (role === "admin" && showAdmin) ? (
                    <button onClick={() => deleteTransaction(tx.id)} className="text-rose-500 hover:underline">
                      {t.deleteBtn}
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">{t.readOnly}</span>
                  )}
                </td>
              </tr>
            ))}
            {displayedTransactions.length === 0 && (
              <tr>
                <td colSpan="4" className="p-6 text-center text-slate-400">{t.noTransactions}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
