# Contrata AI - Design Guidelines

## 1. Brand Identity

**Purpose**: Contrata AI is a professional marketplace connecting service providers with clients. The app must feel trustworthy, efficient, and accessible.

**Aesthetic Direction**: Modern, clean, and warm. The orange primary color conveys energy, trust, and action. Balance between approachable and professional.

**Memorable Element**: Clear subscription tier visualization with remaining weekly applications counter - transparency builds trust.

## 2. Navigation Architecture

**Root Navigation**: Bottom Tab Bar (3 tabs for Providers, 2 tabs for Clients)

**Service Provider Tabs**:
- Home (home icon) - Browse available jobs
- Applications (briefcase icon) - View application history
- Profile (user icon) - Manage profile & subscription

**Client Tabs**:
- My Jobs (briefcase icon) - Posted jobs & applicants
- Profile (user icon) - Account settings

**Auth Flow**: Stack-only (Login → Signup → User Type Selection)

## 3. Color Palette

**Primary Colors**:
- Primary: `#F97316` (vibrant orange)
- Primary Light: `#FFF7ED`
- Primary Dark: `#EA580C`

**Semantic Colors**:
- Success: `#10B981`
- Warning: `#F59E0B`
- Error: `#EF4444`

**Neutral Colors**:
- Background: `#FFFFFF`
- Surface: `#F9FAFB`
- Text Primary: `#111827`
- Text Secondary: `#6B7280`
- Border: `#E5E7EB`

**Subscription Tier Colors**:
- Free: `#6B7280` (gray)
- Starter: `#8B5CF6` (purple)
- Premium: `#F59E0B` (gold)

## 4. Typography

**Font**: System default (SF Pro for iOS, Roboto for Android)

**Scale**:
- Hero: 32px, Bold
- Heading 1: 24px, Bold
- Heading 2: 20px, Semibold
- Body: 16px, Regular
- Caption: 14px, Regular
- Small: 12px, Regular

## 5. Component Styles

**Job Card**: White background, 12px border radius, 16px padding, subtle border, shadow
**Subscription Banner**: Colored background (based on tier), white text, 8px border radius
**Badge**: Small, rounded-full, colored background with matching text
**Primary CTA**: Orange gradient, white text, 12px border radius, 48px height
**Secondary CTA**: White background, orange border, orange text
**Input**: Gray border, 8px border radius, 48px height, focus: orange border
**Avatar**: Circular with border
**Category Card**: Circular avatar with label below

## 6. Screen Specifications

### Login Screen
- Logo centered at top with orange border decoration
- "Insira suas credenciais abaixo" subtitle
- Email and password inputs
- "Entrar" primary button
- "Esqueci minha senha" link
- "Não tem conta? Crie uma agora" link
- Social login options (Google, Apple)
- "Quero conhecer o Contrata AI" link at bottom

### Home Screen (Provider)
- Greeting "Olá, {Name}" with search icon
- Mode indicator "Você está no modo: Contratante/Prestador"
- Scheduled services section with cards
- Categories horizontal scroll with circular avatars
- "Top vagas de serviço" section with job cards
- Job cards show: title, category badge, description preview, price, location, date, "Candidatar-se" button

### Profile Screen
- User avatar with edit icon
- Name and rating stars
- Profile completion indicator
- Menu sections: Dados pessoais, Dashboard administrativo, Dados Pessoais, Configurações, Geral, Suporte, Termos e serviços, Segurança
- "Sair da conta" button at bottom

## 7. Assets to Generate

**icon.png** - App icon with handshake or connection symbol, orange gradient
**splash-icon.png** - Same as app icon
**empty-jobs.png** - Illustration for no jobs available
**empty-applications.png** - Illustration for no applications
