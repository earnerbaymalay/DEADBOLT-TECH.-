import {useState} from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  CheckCircle2,
  KeyRound,
  Landmark,
  PackageCheck,
  Scale,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {ScrollableArea} from '@astryxdesign/core/ScrollableArea';
import {Section} from '@astryxdesign/core/Section';
import {Switch} from '@astryxdesign/core/Switch';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Table} from '@astryxdesign/core/Table';
import {Heading, Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {colorVars, radiusVars} from '@astryxdesign/core/theme/tokens.stylex';
import {DeadboltLogo} from '../components/DeadboltLogo';
import {BRAND, DEADBOLT_TOKEN_MAP, TRUST_FAQS} from '../data/catalog';
import type {PageProps} from '../types';

const styles = stylex.create({
  fullWidthTable: {
    width: '100%',
  },
  swatchBase: {
    flexShrink: 0,
    borderStyle: 'solid',
    borderWidth: '0.0625rem',
    borderColor: colorVars['--color-border'],
    borderRadius: radiusVars['--radius-element'],
    backgroundColor: colorVars['--color-background-card'],
  },
  swatchBody: {
    backgroundColor: colorVars['--color-background-body'],
  },
  swatchSurface: {
    backgroundColor: colorVars['--color-background-surface'],
  },
  swatchCard: {
    backgroundColor: colorVars['--color-background-card'],
  },
  swatchMuted: {
    backgroundColor: colorVars['--color-background-muted'],
  },
  swatchTextPrimary: {
    backgroundColor: colorVars['--color-text-primary'],
  },
  swatchTextSecondary: {
    backgroundColor: colorVars['--color-text-secondary'],
  },
  swatchAccent: {
    backgroundColor: colorVars['--color-accent'],
  },
  swatchTextAccent: {
    backgroundColor: colorVars['--color-text-accent'],
  },
  swatchInfo: {
    backgroundColor: colorVars['--color-info'],
  },
  swatchSuccess: {
    backgroundColor: colorVars['--color-success'],
  },
  swatchBorder: {
    backgroundColor: colorVars['--color-border'],
  },
  swatchBorderEmphasized: {
    backgroundColor: colorVars['--color-border-emphasized'],
  },
  swatchRadiusElement: {
    borderRadius: radiusVars['--radius-element'],
    borderColor: colorVars['--color-text-accent'],
  },
  swatchRadiusContainer: {
    borderRadius: radiusVars['--radius-container'],
    borderColor: colorVars['--color-text-accent'],
  },
});

const TOKEN_SWATCH_STYLES: Record<string, stylex.StyleXStyles> = {
  '--color-background-body': styles.swatchBody,
  '--color-background-surface': styles.swatchSurface,
  '--color-background-card': styles.swatchCard,
  '--color-background-muted': styles.swatchMuted,
  '--color-text-primary': styles.swatchTextPrimary,
  '--color-text-secondary': styles.swatchTextSecondary,
  '--color-accent': styles.swatchAccent,
  '--color-text-accent': styles.swatchTextAccent,
  '--color-info': styles.swatchInfo,
  '--color-success': styles.swatchSuccess,
  '--color-border': styles.swatchBorder,
  '--color-border-emphasized': styles.swatchBorderEmphasized,
  '--radius-element': styles.swatchRadiusElement,
  '--radius-container': styles.swatchRadiusContainer,
};

const VERIFIED_BOOT_STEPS = [
  {
    step: '1. Inspect Tamper Seal',
    detail:
      'Match the serialized void-evident seal (DBT-AU-YYYYMMDD-XXXX) on your plain AusPost Express box against your dispatch email before opening.',
  },
  {
    step: '2. Confirm Yellow Boot State',
    detail:
      'Power on your Pixel. GrapheneOS shows the yellow verified-boot screen with a unique SHA-256 public key fingerprint and "bootloader is locked".',
  },
  {
    step: '3. Cross-Check Fingerprint',
    detail:
      'Compare the on-screen SHA-256 hash with our signed build card and the official key published on grapheneos.org/install/web.',
  },
  {
    step: '4. Run Auditor App (Optional)',
    detail:
      'Use the built-in GrapheneOS Auditor app with a second device to verify hardware-backed Titan M2 attestation.',
  },
];

const AU_BANKING_PAYMENT_ROWS = [
  {
    id: 'bank-commbank',
    system: 'CommBank / Up / Macquarie / ANZ / NAB / Westpac',
    profile: 'Sandboxed Google Play Banking Profile (+A$0)',
    status: 'Supported — isolate banking in a secondary user profile',
  },
  {
    id: 'bank-mygov',
    system: 'myGov & myID (Australia)',
    profile: 'Sandboxed Google Play + Verified Boot Locked',
    status: 'Supported — passes Play Integrity basic + locked bootloader',
  },
  {
    id: 'pay-payid',
    system: `PayID (${BRAND.payId})`,
    profile: 'AU Instant NPP Transfer',
    status: '$0 surcharge — fastest AusPost dispatch clearance',
  },
  {
    id: 'pay-stripe',
    system: 'Stripe Payment Links (AU Domestic Card / Apple Pay)',
    profile: 'Hosted Checkout',
    status: '1.65% + A$0.30 AU domestic card fee',
  },
];

function validateSealId(raw: string): {
  isValid: boolean;
  summary: string;
} {
  const trimmed = raw.trim().toUpperCase();
  const match = /^DBT-AU-(\d{4})(\d{2})(\d{2})-([A-F0-9]{4})$/.exec(trimmed);
  if (!match) {
    return {
      isValid: false,
      summary:
        'Invalid format. Expected DBT-AU-YYYYMMDD-XXXX (e.g. DBT-AU-20261209-0941). Do not break the seal if the physical number does not match your manifest.',
    };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  const dateValid =
    year >= 2024 &&
    dateObj.getUTCFullYear() === year &&
    dateObj.getUTCMonth() === month - 1 &&
    dateObj.getUTCDate() === day;

  if (!dateValid) {
    return {
      isValid: false,
      summary: `Seal date ${match[1]}-${match[2]}-${match[3]} is not a valid dispatch date. Contact ${BRAND.email} before opening.`,
    };
  }

  return {
    isValid: true,
    summary: `Valid Deadbolt Tech AusPost Express seal format (${trimmed}) — issued ${match[1]}-${match[2]}-${match[3]}, lot suffix ${match[4]}. Cross-check against your dispatch email before opening.`,
  };
}

export function TrustAndStyleGuidePage({onNavigate}: PageProps) {
  const [activeTab, setActiveTab] = useState<string>('trust');
  const [sealInput, setSealInput] = useState('DBT-AU-20261209-0941');
  const [specimenClicks, setSpecimenClicks] = useState(0);
  const [specimenSwitchOn, setSpecimenSwitchOn] = useState(false);

  const sealValidation = validateSealId(sealInput);

  return (
    <VStack gap={6}>
      <Section variant="section" padding={5}>
        <VStack gap={4}>
          <VStack gap={3}>
            <HStack gap={2} wrap="wrap" vAlign="center">
              <Badge variant="info" label="OAIC Privacy Act 1988" />
              <Badge variant="success" label="Australian Consumer Law" />
              <Badge variant="neutral" label="Astryx 0.7.20 · deadbolt-tech" />
            </HStack>
            <Heading level={1}>Trust, Verification &amp; Design System</Heading>
            <Text type="body" color="secondary">
              Cryptographic verification instructions, lawful Australian
              positioning, ACL warranty terms, and the live compiled Astryx
              Forensic Cobalt theme.
            </Text>
          </VStack>

          <TabList
            role="tablist"
            value={activeTab}
            onChange={setActiveTab}
            hasDivider
          >
            <Tab
              value="trust"
              label="Trust, Verification & ACL Center"
              icon={<Icon icon={ShieldCheck} />}
            />
            <Tab
              value="styleguide"
              label="Live Astryx Style Guide"
              icon={<Icon icon={Terminal} />}
            />
          </TabList>
        </VStack>
      </Section>

      {activeTab === 'trust' ? (
        <VStack gap={6}>
          <Grid columns={{minWidth: 280}} gap={4}>
            <Card padding={4}>
              <VStack gap={2}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={Scale} size="sm" color="accent" />
                  <Heading level={3}>Lawful Privacy-by-Design</Heading>
                </HStack>
                <Text type="supporting" color="secondary">
                  Deadbolt Tech builds and repairs open-source, user-controlled
                  hardware in full compliance with the Australian Privacy Act
                  1988 (OAIC APPs &amp; NDB scheme). Every device uses standard
                  commercial IMEIs, stock carrier compatibility, and verifiable
                  upstream OS builds—explicitly rejecting illicit &ldquo;burner
                  phone&rdquo; stigma.
                </Text>
              </VStack>
            </Card>

            <Card padding={4}>
              <VStack gap={2}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={PackageCheck} size="sm" color="success" />
                  <Heading level={3}>ACL Warranty &amp; 14-Day Returns</Heading>
                </HStack>
                <Text type="supporting" color="secondary">
                  Open-Box and A-Grade hardware (including turnkey ThinkPads and
                  Home/SOHO gateways) carry a 24-month Australian Consumer Law
                  (ACL) hardware warranty; B-Grade Pixels, Travel Routers, BYO
                  hardening, and Zero-Access OEM repairs carry 12 months.
                  Unsealed, unmodified hardware qualifies for a 14-day
                  change-of-mind return.
                </Text>
              </VStack>
            </Card>
          </Grid>

          <Section variant="section" padding={5}>
            <VStack gap={4}>
              <HStack gap={2} vAlign="center">
                <Icon icon={KeyRound} size="sm" color="accent" />
                <Heading level={2}>
                  Interactive Tamper-Seal Validator &amp; Verified Boot Guide
                </Heading>
              </HStack>

              <Grid columns={{minWidth: 280}} gap={4} align="start">
                <VStack gap={3}>
                  <TextInput
                    label="Tamper-Evident Void Seal ID Specimen"
                    description="Enter a strip serial (DBT-AU-YYYYMMDD-XXXX) to validate formatting and dispatch date."
                    value={sealInput}
                    onChange={setSealInput}
                  />
                  <HStack gap={2} wrap="wrap">
                    <Button
                      label="Load Valid Seal"
                      size="sm"
                      variant="secondary"
                      onClick={() => setSealInput('DBT-AU-20261209-0941')}
                    />
                    <Button
                      label="Test Tampered / Bad ID"
                      size="sm"
                      variant="ghost"
                      onClick={() => setSealInput('DBT-INVALID-00')}
                    />
                  </HStack>
                </VStack>

                <Banner
                  status={sealValidation.isValid ? 'success' : 'error'}
                  title={
                    sealValidation.isValid
                      ? 'Seal Format Verified (DBT-AU)'
                      : 'Seal Format Check Failed'
                  }
                  description={sealValidation.summary}
                />
              </Grid>

              <Grid columns={{minWidth: 240}} gap={4}>
                {VERIFIED_BOOT_STEPS.map((item) => (
                  <Card key={item.step} padding={4} variant="muted">
                    <VStack gap={2}>
                      <Text
                        type="code"
                        size="xsm"
                        weight="bold"
                        color="accent"
                      >
                        {item.step}
                      </Text>
                      <Text type="supporting" color="secondary">
                        {item.detail}
                      </Text>
                    </VStack>
                  </Card>
                ))}
              </Grid>

              <CodeBlock
                title="SAMPLE PIXEL 9 PRO VERIFIED BOOT FINGERPRINT (GRAPHENEOS)"
                language="plaintext"
                code="097B 2220 7B2C 96F8 6146 660E 4844 7768 3D5C 4920"
                width="100%"
                isWrapped
              />
            </VStack>
          </Section>

          <Section variant="section" padding={5}>
            <VStack gap={3}>
              <HStack gap={2} vAlign="center">
                <Icon icon={Landmark} size="sm" color="accent" />
                <Heading level={2}>
                  AU Banking, myGov &amp; Payment Transparency
                </Heading>
              </HStack>
              <Text type="supporting" color="secondary">
                Verified Australian app compatibility and $0-surcharge PayID vs
                Stripe Payment Link fee disclosure.
              </Text>
              <ScrollableArea
                axis="inline"
                width="100%"
                label="AU banking and payment transparency table"
              >
                <Table
                  data={AU_BANKING_PAYMENT_ROWS}
                  idKey="id"
                  isStriped
                  hasHover
                  xstyle={styles.fullWidthTable}
                  columns={[
                    {key: 'system', header: 'App / Payment Rail'},
                    {key: 'profile', header: 'Configuration'},
                    {key: 'status', header: 'Status & Fee'},
                  ]}
                />
              </ScrollableArea>
            </VStack>
          </Section>

          <Section variant="section" padding={5}>
            <VStack gap={3}>
              <Heading level={2}>Frequently Asked Questions</Heading>
              <CollapsibleGroup type="single" hasDividers>
                {TRUST_FAQS.map((faq) => (
                  <Collapsible
                    key={faq.id}
                    value={faq.id}
                    trigger={
                      <Text type="body" weight="semibold">
                        {faq.question}
                      </Text>
                    }
                  >
                    <Text type="supporting" color="secondary">
                      {faq.answer}
                    </Text>
                  </Collapsible>
                ))}
              </CollapsibleGroup>
            </VStack>
          </Section>

          <HStack gap={3} wrap="wrap">
            <Button
              label="Browse Encrypted Pixels"
              variant="primary"
              size="md"
              onClick={() => onNavigate('phones')}
            />
            <Button
              label="Book Zero-Access Repair"
              variant="secondary"
              size="md"
              onClick={() => onNavigate('repair')}
            />
          </HStack>
        </VStack>
      ) : (
        <VStack gap={6}>
          <Section variant="section" padding={5}>
            <VStack gap={4}>
              <VStack gap={1}>
                <Text type="code" size="xsm" weight="bold" color="accent">
                  ASTRYX 0.7.20 · DEADBOLT-TECH · FORENSIC COBALT
                </Text>
                <Heading level={2}>Color &amp; Geometry Tokens</Heading>
                <Text type="supporting" color="secondary">
                  Dark-only blue-forward forensic lab palette rendered directly
                  from compiled Astryx CSS custom properties.
                </Text>
              </VStack>

              <Grid columns={{minWidth: 280}} gap={3}>
                {DEADBOLT_TOKEN_MAP.map((item) => (
                  <Card key={item.token} padding={3} variant="muted">
                    <HStack gap={3} vAlign="center">
                      <VStack
                        width={40}
                        height={40}
                        xstyle={[
                          styles.swatchBase,
                          TOKEN_SWATCH_STYLES[item.token],
                        ]}
                      >
                        <Text type="supporting" color="inherit">
                          {' '}
                        </Text>
                      </VStack>
                      <VStack gap={0}>
                        <Text type="code" size="xsm" weight="bold">
                          {item.token}
                        </Text>
                        <Text
                          type="code"
                          size="xsm"
                          color="accent"
                          hasTabularNumbers
                        >
                          {item.value}
                        </Text>
                        <Text type="supporting" color="secondary">
                          {item.role}
                        </Text>
                      </VStack>
                    </HStack>
                  </Card>
                ))}
              </Grid>
            </VStack>
          </Section>

          <Section variant="section" padding={5}>
            <VStack gap={4}>
              <Heading level={2}>
                V2-C Sliding Deadbolt Pin &amp; Typography Scale
              </Heading>
              <Grid columns={{minWidth: 320}} gap={4}>
                <Card padding={4} variant="muted">
                  <VStack gap={3}>
                    <Text type="code" size="xsm" color="secondary">
                      DISPLAY LOCKUP (LG) &amp; HEADER SCALE (SM)
                    </Text>
                    <DeadboltLogo size="lg" showTagline />
                    <Divider />
                    <DeadboltLogo size="md" />
                    <DeadboltLogo size="sm" showTagline />
                  </VStack>
                </Card>

                <Card padding={4} variant="muted">
                  <VStack gap={3}>
                    <Text type="code" size="xsm" color="secondary">
                      MICRO-SCALE ICON LEGIBILITY (16PX &amp; 32PX)
                    </Text>
                    <HStack gap={4} vAlign="center" wrap="wrap">
                      <HStack gap={2} vAlign="center">
                        <img
                          src="/favicon.svg"
                          width={16}
                          height={16}
                          alt="16px Deadbolt Tech V2-C favicon preview"
                        />
                        <Text type="code" size="xsm">
                          16×16 favicon.svg
                        </Text>
                      </HStack>
                      <HStack gap={2} vAlign="center">
                        <img
                          src="/assets/deadbolt-logo-mark-micro.svg"
                          width={32}
                          height={32}
                          alt="32px Deadbolt Tech V2-C micro mark preview"
                        />
                        <Text type="code" size="xsm">
                          32×32 micro mark
                        </Text>
                      </HStack>
                    </HStack>
                    <Text type="supporting" color="secondary">
                      Micro variant widens the keyhole (r=6.5), air gap (8px),
                      and Cyan engagement notch (7px) so crisp edges hold down
                      to 16×16px.
                    </Text>
                  </VStack>
                </Card>
              </Grid>

              <VStack gap={2}>
                <Heading level={1} type="display-2">
                  Display 2 · Barlow Condensed · Sovereign Hardware
                </Heading>
                <Heading level={2}>
                  Heading Level 2 · Barlow Condensed · Forensic Lab
                </Heading>
                <Heading level={3}>
                  Heading Level 3 · Barlow Condensed · Hardware Spec
                </Heading>
                <Text type="body">
                  Body Text · Figtree high-legibility interface copy for
                  Australian privacy consumers.
                </Text>
                <Text type="code" size="sm" color="secondary" hasTabularNumbers>
                  Code / Telemetry · JetBrains Mono · DBT-AU-20261209-0941 ·
                  A$1,290 · SHA-256 VERIFIED
                </Text>
              </VStack>
            </VStack>
          </Section>

          <Card padding={5}>
            <VStack gap={4}>
              <Heading level={2}>Live Interactive Component Specimens</Heading>
              <Text type="supporting" color="secondary">
                All controls below are live Astryx 0.7.20 components styled by
                deadboltTechTheme.
              </Text>

              <HStack gap={2} wrap="wrap">
                <Button
                  label={`Primary Cobalt (${specimenClicks})`}
                  variant="primary"
                  size="md"
                  onClick={() => setSpecimenClicks((c) => c + 1)}
                />
                <Button
                  label="Secondary Action"
                  variant="secondary"
                  size="md"
                  onClick={() => setSpecimenClicks((c) => c + 1)}
                />
                <Button
                  label="Ghost Action"
                  variant="ghost"
                  size="md"
                  onClick={() => setSpecimenClicks((c) => c + 1)}
                />
                <Button
                  label="Destructive"
                  variant="destructive"
                  size="md"
                  onClick={() => setSpecimenClicks(0)}
                />
              </HStack>

              <HStack gap={2} wrap="wrap">
                <Badge variant="success" label="Verified Boot (Pass)" />
                <Badge variant="info" label="Titan M2 / Cyan" />
                <Badge variant="warning" label="B-Grade" />
                <Badge variant="error" label="Tamper Alert" />
                <Badge variant="neutral" label="ACL 24 Mo" />
              </HStack>

              <Switch
                label="Neutral Steel Unchecked Track Specimen"
                description="Unchecked state uses muted slate (#334155); checked state switches to Forensic Cobalt (#2563EB)."
                value={specimenSwitchOn}
                onChange={setSpecimenSwitchOn}
              />

              <Divider />

              <TextInput
                label="Tamper-Seal Serial Lookup Specimen"
                description="Live Astryx TextInput with mono seal ID."
                value={sealInput}
                onChange={setSealInput}
              />

              <Banner
                status="info"
                title="Live Astryx Banner Specimen"
                description={`Active seal reference: ${sealInput || 'NONE'}`}
                endContent={
                  <Icon icon={CheckCircle2} size="sm" color="info" />
                }
              />
            </VStack>
          </Card>
        </VStack>
      )}
    </VStack>
  );
}
