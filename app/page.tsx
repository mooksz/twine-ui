import { Container } from '@/components/atoms/grid/container/Container';
import { Eyebrow } from '@/components/atoms/eyebrow/Eyebrow';
import { Heading } from '@/components/atoms/heading/Heading';
import { Section } from '@/components/atoms/section/Section';
import { Text } from '@/components/atoms/text/Text';

export default function Home() {
    return (
        <Section>
            <Container>
                <Eyebrow>Example page</Eyebrow>
                <Heading level={1}>Welcome</Heading>
                <Text size="lg" muted>
                    Replace this page with your own content.
                </Text>
            </Container>
        </Section>
    );
}
