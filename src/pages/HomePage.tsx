import {
  ArrowRight,
  CheckCircle2,
  Laptop,
  Lock,
  PackageCheck,
  Router,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Code} from '@astryxdesign/core/Code';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {BRAND, GRADES} from '../data/catalog';
import type {DeviceGrade, PageId, PageProps} from '../types';

const TELEMETRY_PILLS = [
  'Titan M2 Verified Boot',
  'Zero-Access Repair Mode',
  '12–24 Mo ACL Warranty',
  'AusPost Express Tamper-Sealed',
] as const;

const PILLARS: {
  id: string;
  page: PageId;
  badge: string;
  badgeVariant: 'info' | 'neutral' | 'success';
  title: string;
  priceHint: string;
  summary: string;
  cta: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: 'pillar-phones',
    page: 'phones',
    badge: 'GrapheneOS',
    badgeVariant: 'info',
    title: 'Encrypted Pixels',
    priceHint: 'From A$460',
    summary:
      'Refurbished & Open-Box Google Pixels flashed with GrapheneOS, locked bootloader, Titan M2 verified boot receipt, and optional banking profile.',
    cta: 'Browse Pixels',
    icon: Smartphone,
  },
  {
    id: 'pillar-laptops',
    page: 'hardening',
    badge: 'LUKS2 + TPM2',
    badgeVariant: 'info',
    title: 'Laptop Hardening',
    priceHint: 'From A$249',
    summary:
      'BYO mail-in hardening (A$249) or turnkey ThinkPads (A$1,290+) with LUKS2 full-disk encryption, UEFI supervisor lock, and FIDO2 YubiKey unlock.',
    cta: 'Configure Laptop',
    icon: Laptop,
  },
  {
    id: 'pillar-network',
    page: 'hardening',
    badge: 'WireGuard + VLAN',
    badgeVariant: 'info',
    title: 'Network Security',
    priceHint: 'From A$229',
    summary:
      'Pre-hardened GL.iNet travel routers, OpenWrt home gateways, and OPNsense SOHO firewalls with kill-switch VPN and encrypted DNS.',
    cta: 'Explore Routers',
    icon: Router,
  },
  {
    id: 'pillar-repair',
    page: 'repair',
    badge: 'Repair Mode',
    badgeVariant: 'success',
    title: 'Zero-Access Repair',
    priceHint: 'From A$139',
    summary:
      'OEM OLED, battery, and port repairs using Android/Apple Repair Mode and tamper-evident AusPost Express kits. Your PIN stays yours.',
    cta: 'Book Mail-In Repair',
    icon: Wrench,
  },
];

const MAIL_IN_STEPS = [
  {
    step: '01',
    title: 'Configure or Book Online',
    detail:
      'Select your hardened device or book a zero-access repair. Receive an instant AUD quote and privacy-minimal reference.',
  },
  {
    step: '02',
    title: 'Tamper-Sealed AusPost Express',
    detail:
      'We dispatch a plain AusPost Express mailer with a serialized void-evident seal (DBT-AU-YYYYMMDD-XXXX) for inbound or outbound transit.',
  },
  {
    step: '03',
    title: 'Zero-Access Bench Work',
    detail:
      'Official GrapheneOS flash, LUKS2/TPM2 sealing, or OEM repair in Repair Mode on an ESD-safe bench—never requesting your user unlock PIN.',
  },
  {
    step: '04',
    title: 'Verified Boot & Return',
    detail:
      'Cross-check your hardware seal ID and SHA-256 verified boot fingerprint on first power-on. Backed by 12–24 month ACL warranty.',
  },
];

export function HomePage({onNavigate}: PageProps) {
  const gradeKeys: DeviceGrade[] = ['Open-Box', 'A-Grade', 'B-Grade'];

  return (
    <VStack gap={6}>
      <Section variant="section" padding={5} dividers={['bottom']}>
        <VStack gap={5}>
          <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={6} align="center">
            <VStack gap={4}>
              <HStack gap={2} wrap="wrap" vAlign="center">
                <Badge
                  variant="info"
                  label="Australia-Wide Sovereign Mail-In"
                />
                <Badge
                  variant="neutral"
                  label="OAIC Privacy Act 1988 Compliant"
                />
              </HStack>

              <Heading level={1} type="display-2">
                {BRAND.tagline}
              </Heading>

              <Text type="body" color="secondary">
                Circular refurbished Pixels running GrapheneOS, hardened
                ThinkPads, WireGuard-first routers, and OEM repairs that never
                ask for your passcode. Built for journalists, clinicians,
                lawyers, and everyday Australians.
              </Text>

              <HStack gap={3} wrap="wrap">
                <Button
                  label="Shop Encrypted Pixels"
                  variant="primary"
                  size="lg"
                  icon={<Icon icon={Smartphone} />}
                  onClick={() => onNavigate('phones')}
                />
                <Button
                  label="Book Zero-Access Repair"
                  variant="secondary"
                  size="lg"
                  icon={<Icon icon={Wrench} />}
                  onClick={() => onNavigate('repair')}
                />
                <Button
                  label="Verify & ACL Trust"
                  variant="ghost"
                  size="lg"
                  icon={<Icon icon={ShieldCheck} />}
                  onClick={() => onNavigate('trust')}
                />
              </HStack>
            </VStack>

            <Card padding={0}>
              <AspectRatio ratio={16 / 9} fit="cover">
                <img
                  src={`${import.meta.env.BASE_URL}assets/deadbolt-hero-hardware.jpg`}
                  alt="Deadbolt Tech sovereign hardware bench featuring Pixel GrapheneOS handset, hardened ThinkPad, and travel router"
                />
              </AspectRatio>
            </Card>
          </Grid>

          <Section variant="muted" padding={3}>
            <HStack gap={4} wrap="wrap" hAlign="between" vAlign="center">
              {TELEMETRY_PILLS.map((item) => (
                <HStack key={item} gap={2} vAlign="center">
                  <Icon icon={CheckCircle2} size="sm" color="success" />
                  <Text type="code" size="xsm" weight="semibold">
                    {item}
                  </Text>
                </HStack>
              ))}
            </HStack>
          </Section>
        </VStack>
      </Section>

      <Section variant="transparent" padding={0}>
        <VStack gap={4}>
          <HStack hAlign="between" vAlign="end" wrap="wrap" gap={2}>
            <VStack gap={1}>
              <Text type="code" size="xsm" weight="bold" color="accent">
                FOUR SOVEREIGN PILLARS
              </Text>
              <Heading level={2}>Hardware, Hardening &amp; Zero-Access Care</Heading>
            </VStack>
            <Text type="supporting" color="secondary">
              All prices in AUD incl. GST · 100% online nationwide Australia
            </Text>
          </HStack>

          <Grid columns={{minWidth: 250}} gap={4}>
            {PILLARS.map((pillar) => (
              <Card key={pillar.id} padding={4}>
                <VStack gap={3} vAlign="between" height="100%">
                  <VStack gap={2}>
                    <HStack hAlign="between" vAlign="center" gap={2} wrap="wrap">
                      <Badge
                        variant={pillar.badgeVariant}
                        label={pillar.badge}
                      />
                      <Text
                        type="code"
                        size="xsm"
                        weight="bold"
                        color="accent"
                        hasTabularNumbers
                      >
                        {pillar.priceHint}
                      </Text>
                    </HStack>
                    <HStack gap={2} vAlign="center">
                      <Icon icon={pillar.icon} size="sm" color="accent" />
                      <Heading level={3}>{pillar.title}</Heading>
                    </HStack>
                    <Text type="supporting" color="secondary">
                      {pillar.summary}
                    </Text>
                  </VStack>
                  <Button
                    label={pillar.cta}
                    variant="secondary"
                    size="md"
                    icon={<Icon icon={ArrowRight} />}
                    onClick={() => onNavigate(pillar.page)}
                  />
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>
      </Section>

      <Divider />

      <Section variant="section" padding={5}>
        <VStack gap={4}>
          <VStack gap={1}>
            <Text type="code" size="xsm" weight="bold" color="accent">
              TRANSPARENT COSMETIC GRADING
            </Text>
            <Heading level={2}>
              Circular Hardware Clarity, Cryptographically Verified
            </Heading>
            <Text type="body" color="secondary">
              Every handset passes identical Titan M2, OLED, and RF diagnostics.
              You only choose cosmetic condition and battery floor.
            </Text>
          </VStack>

          <Grid columns={{minWidth: 260}} gap={4}>
            {gradeKeys.map((key) => {
              const info = GRADES[key];
              return (
                <Card key={key} padding={4} variant="muted">
                  <VStack gap={2}>
                    <HStack hAlign="between" vAlign="center">
                      <Heading level={3}>{info.grade}</Heading>
                      <Badge
                        variant={info.badgeVariant}
                        label={`${info.warrantyMonths} Mo ACL`}
                      />
                    </HStack>
                    <Text type="supporting" weight="semibold">
                      Battery: {info.batteryMinimum}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {info.cosmeticSummary}
                    </Text>
                  </VStack>
                </Card>
              );
            })}
          </Grid>
        </VStack>
      </Section>

      <Section variant="transparent" padding={0}>
        <VStack gap={4}>
          <VStack gap={1}>
            <Text type="code" size="xsm" weight="bold" color="accent">
              CHAIN OF CUSTODY
            </Text>
            <Heading level={2}>4-Step Sovereign Mail-In Flow</Heading>
          </VStack>

          <Grid columns={{minWidth: 230}} gap={4}>
            {MAIL_IN_STEPS.map((item) => (
              <Card key={item.step} padding={4}>
                <VStack gap={2}>
                  <HStack gap={2} vAlign="center">
                    <Icon icon={PackageCheck} size="sm" color="accent" />
                    <Text type="code" size="xsm" weight="bold" color="accent">
                      STEP {item.step}
                    </Text>
                  </HStack>
                  <Heading level={4}>{item.title}</Heading>
                  <Text type="supporting" color="secondary">
                    {item.detail}
                  </Text>
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>
      </Section>

      <Card padding={5} variant="muted">
        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={4}>
          <VStack gap={1} maxWidth="42rem">
            <HStack gap={2} vAlign="center">
              <Icon icon={Lock} size="sm" color="accent" />
              <Heading level={3}>
                Built for Scrutiny by Reddit, Lemmy &amp; Infosec Teardowns
              </Heading>
            </HStack>
            <Text type="body" color="secondary">
              Don’t trust marketing claims—inspect our verified boot hash
              walkthrough, tamper-seal numbering (
              <Code>DBT-AU-YYYYMMDD-XXXX</Code>), and Australian Consumer Law
              commitments across r/GrapheneOS, r/privacy, r/AusTech, and Lemmy
              c/privacy.
            </Text>
          </VStack>
          <HStack gap={3} wrap="wrap">
            <Button
              label="Inspect Trust & Verification"
              variant="primary"
              size="md"
              onClick={() => onNavigate('trust')}
            />
            <Button
              label="Configure Hardening"
              variant="secondary"
              size="md"
              onClick={() => onNavigate('hardening')}
            />
          </HStack>
        </HStack>
      </Card>
    </VStack>
  );
}
