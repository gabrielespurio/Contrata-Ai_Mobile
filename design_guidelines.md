# Contrata AI - Design Guidelines

## 1. Brand Identity

**Purpose**: Contrata AI is a professional marketplace connecting service providers with clients. The app must feel trustworthy, efficient, and accessible to both blue-collar workers and those hiring them.

**Aesthetic Direction**: Professional marketplace - clean, trustworthy, and action-oriented. Balance between approachable (for service providers) and credible (for clients). Think LinkedIn meets TaskRabbit, not frivolous gig economy.

**Memorable Element**: Clear, upfront subscription tier visualization with remaining weekly applications counter - transparency builds trust.

## 2. Navigation Architecture

**Root Navigation**: Bottom Tab Bar (3 tabs for Providers, 2 tabs for Clients)

**Service Provider Tabs**:
- Home (feed icon) - Browse available jobs
- Applications (briefcase icon) - View application history
- Profile (user icon) - Manage profile & subscription

**Client Tabs**:
- My Jobs (briefcase icon) - Posted jobs & applicants
- Profile (user icon) - Account settings

**Auth Flow**: Stack-only (Login → Signup → User Type Selection)

## 3. Screen-by-Screen Specifications

### Auth Screens

**Login Screen**
- Layout: Centered form, no header
- Components: Logo (top), email/password inputs, primary CTA "Entrar", link "Criar conta"
- Safe area: top: insets.top + 40, bottom: insets.bottom + 24

**Signup Screen**
- Layout: Scrollable form, back button header
- Components: Name, email, password fields, user type selector (radio buttons: Prestador/Contratante), primary CTA "Cadastrar"
- Safe area: top: headerHeight + 24, bottom: insets.bottom + 24

### Service Provider Screens

**Home (Job Feed)**
- Header: Transparent with category filter icon (right)
- Layout: Scrollable list with pull-to-refresh
- Components: Job cards (title, category badge, location, brief description, "Candidatar" button), subscription status banner (sticky at top if near limit)
- Empty state: "Nenhuma vaga disponível" illustration
- Safe area: top: headerHeight + 16, bottom: tabBarHeight + 16

**Job Detail Modal**
- Layout: Native modal, close button (top-left)
- Components: Job title, company/client name, full description, location, category, primary CTA "Candidatar-se" (bottom)
- Safe area: top: insets.top + 16, bottom: insets.bottom + 24

**Applications Screen**
- Header: Default with title "Minhas Candidaturas"
- Layout: Scrollable list
- Components: Application cards (job title, date, status badge)
- Empty state: "Você ainda não se candidatou" illustration
- Safe area: top: headerHeight + 16, bottom: tabBarHeight + 16

**Profile Screen**
- Header: Default with "Editar" button (right)
- Layout: Scrollable
- Components: Avatar, name, bio text area, category picker, location input, subscription tier card (shows plan, remaining applications, "Fazer upgrade" CTA), logout button
- Safe area: top: headerHeight + 16, bottom: tabBarHeight + 24

### Client Screens

**My Jobs Screen**
- Header: Transparent with "+" button (right) for creating job
- Layout: Scrollable list
- Components: Job cards (title, applicant count badge, date posted), floating action button "Nova Vaga"
- Empty state: "Publique sua primeira vaga" illustration
- Safe area: top: headerHeight + 16, bottom: tabBarHeight + 16

**Create/Edit Job Modal**
- Layout: Scrollable form in native modal
- Header: "Nova Vaga" title, cancel (left), save (right)
- Components: Title input, description textarea, category picker, location input
- Safe area: top: insets.top + 16, bottom: insets.bottom + 24

**Applicants List Screen**
- Header: Default with job title
- Layout: Scrollable list
- Components: Applicant cards (avatar, name, brief bio, "Ver perfil" link)
- Empty state: "Nenhum candidato ainda" illustration
- Safe area: top: headerHeight + 16, bottom: tabBarHeight + 16

## 4. Color Palette

- Primary: `#2563EB` (trustworthy blue)
- Primary Light: `#DBEAFE`
- Success: `#10B981`
- Warning: `#F59E0B`
- Error: `#EF4444`
- Background: `#F9FAFB`
- Surface: `#FFFFFF`
- Text Primary: `#111827`
- Text Secondary: `#6B7280`
- Border: `#E5E7EB`

**Subscription Tier Colors**:
- Free: `#6B7280` (gray)
- Starter: `#8B5CF6` (purple)
- Premium: `#F59E0B` (gold)

## 5. Typography

**Font**: System default (SF Pro for iOS, Roboto for Android)

**Scale**:
- Hero: 32px, Bold
- Heading 1: 24px, Bold
- Heading 2: 20px, Semibold
- Body: 16px, Regular
- Caption: 14px, Regular
- Small: 12px, Regular

## 6. Component Styles

**Job Card**: Surface color, 12px border radius, 16px padding, subtle border
**Subscription Banner**: Colored background (based on tier), white text, 8px border radius
**Badge**: Small, rounded-full, colored background with matching text
**Primary CTA**: Primary color, white text, 12px border radius, 48px height, drop shadow (floating buttons only)
**Input**: Border color, 8px border radius, 48px height
**Floating Action Button**: Primary color, circular, drop shadow (offset: 0/2, opacity: 0.10, radius: 2)

## 7. Assets to Generate

**icon.png** - App icon featuring abstract handshake or connection symbol, blue gradient
- WHERE USED: Device home screen

**splash-icon.png** - Same as app icon
- WHERE USED: Launch screen

**empty-jobs.png** - Illustration of clipboard with search icon, subtle blue/gray tones
- WHERE USED: Home screen when no jobs available

**empty-applications.png** - Illustration of empty folder or mailbox, encouraging
- WHERE USED: Applications screen when user hasn't applied yet

**empty-my-jobs.png** - Illustration of megaphone or announcement symbol
- WHERE USED: Client's My Jobs screen when no jobs posted

**empty-applicants.png** - Illustration of hourglass or waiting symbol
- WHERE USED: Applicants list when no one has applied

**user-avatar-1.png through user-avatar-4.png** - Diverse professional avatars (different genders/ethnicities)
- WHERE USED: Default profile avatars, applicant cards