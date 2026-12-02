import '@mantine/core/styles.css'
import {
    DEFAULT_THEME,
    ActionIcon,
    Container,
    Group,
    MantineProvider,
    Stack,
    Text,
    Title,
    Space,
    SimpleGrid,
    Card,
    Image
} from '@mantine/core'
import {
    IconBrandGithub,
    IconBrandReddit,
    IconBrandTwitch,
    IconBrandTwitter,
    IconCalendarClock,
    IconExternalLink,
    IconExternalLinkOff
} from '@tabler/icons-react'

function HeaderSocialMedia() {
    return <Group>
        <ActionIcon c={'dimmed'} component={'a'} href={'https://github.com/jarrodnorwell'} target={'_blank'} variant={'transparent'}>
            <IconBrandGithub />
        </ActionIcon>
        <ActionIcon c={'red'} component={'a'} href={'https://reddit.com/u/antique_codes'} target={'_blank'} variant={'transparent'}>
            <IconBrandReddit />
        </ActionIcon>
        <ActionIcon c={'violet'} component={'a'} href={'https://twitch.tv/antique_codes'} target={'_blank'} variant={'transparent'}>
            <IconBrandTwitch />
        </ActionIcon>
        <ActionIcon c={'blue'} component={'a'} href={'https://twitter.com/antique_codes'} target={'_blank'} variant={'transparent'}>
            <IconBrandTwitter />
        </ActionIcon>
    </Group>
}

function HeaderTitleSubtitle() {
    return <Stack>
        <Title order={1}>Jarrod Norwell</Title>
        <Text c={'dimmed'}>28. Australian. Software Developer</Text>
    </Stack>
}

function MainAbout() {
    return <Stack>
        <Group>
            <Title order={2}>About</Title>
            <Title c={'dimmed'} order={2}>Jarrod Norwell</Title>
        </Group>
        <Text c={'dimmed'}>
            Jarrod Norwell is a self-taught software developer born in Narrogin, Western Australia, with over 16 years of experience across nine programming languages. His expertise spans software engineering, cross-platform application development, low-level systems programming, and emulation development
        </Text>
    </Stack>
}

function MainProjectsApplications() {
    return <Stack>
        <Group>
            <Title order={2}>Projects</Title>
            <Title c={'dimmed'} order={2}>Applications</Title>
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 3 }}>
            <Card p={'lg'} pb={0} radius={'xl'} shadow={'lg'} withBorder>
                <Stack>
                    <Group>
                        <Image src={'/folium/small_square.png'} h={50} w={'auto'} />
                    </Group>
                    <Group>
                        <Title order={3}>Folium</Title>
                        <ActionIcon c={'blue'} variant={'transparent'}>
                            <IconExternalLink size={DEFAULT_THEME.headings.sizes.h3.fontSize} />
                        </ActionIcon>
                    </Group>
                    <Text c={'dimmed'}>Folium is a beautifully designed emulation app bringing retro gaming to Apple devices</Text>
                    <Space />
                    <Image fit={'cover'} style={{ objectPosition: 'top' }} src={'/folium/sony/ps1/emulation.png'} h={960 / 1.66} />
                </Stack>
            </Card>
        </SimpleGrid>
    </Stack>
}

/*
function MainProjectsEmulators() {
    return <Stack>
        <Group>
            <Title order={2}>Projects</Title>
            <Title c={'dimmed'} order={2}>Emulators</Title>
        </Group>
        <SimpleGrid cols={{ base: 1 }}>
            <Card radius={'lg'} shadow={'lg'} withBorder></Card>
        </SimpleGrid>
    </Stack>
}
*/

function MainExperienceCompanies() {
    return <Stack>
        <Group>
            <Title order={2}>Experience</Title>
            <Title c={'dimmed'} order={2}>Companies</Title>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Australian Karaoke</Title>
                    <ActionIcon c={'red'} variant={'transparent'}>
                        <IconExternalLinkOff />
                    </ActionIcon>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Group>
                        <Title order={3}>Beeper</Title>
                        <Title c={'dimmed'} order={3}>(formerly Texts)</Title>
                    </Group>
                    <ActionIcon c={'blue'} component={'a'} href={'https://beeper.com'} target={'_blank'} variant={'transparent'}>
                        <IconExternalLink />
                    </ActionIcon>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Blueprint Health & Fitness</Title>
                    <ActionIcon c={'red'} variant={'transparent'}>
                        <IconExternalLinkOff />
                    </ActionIcon>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Seniors Discounts</Title>
                    <ActionIcon c={'red'} variant={'transparent'}>
                        <IconExternalLinkOff />
                    </ActionIcon>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Wopadu</Title>
                    <ActionIcon c={'red'} variant={'transparent'}>
                        <IconExternalLinkOff />
                    </ActionIcon>
                </Group>
            </Card>
        </SimpleGrid>
    </Stack>
}

function MainExperienceLanguages() {
    return <Stack>
        <Group>
            <Title order={2}>Experience</Title>
            <Title c={'dimmed'} order={2}>Languages</Title>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 4 }}>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>C++</Title>
                    <Group gap={'xs'}>
                        <Title c={'blue'} order={3}>8</Title>
                        <ActionIcon c={'blue'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>CSS</Title>
                    <Group gap={'xs'}>
                        <Title c={'grape'} order={3}>5</Title>
                        <ActionIcon c={'grape'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>HTML</Title>
                    <Group gap={'xs'}>
                        <Title c={'orange'} order={3}>5</Title>
                        <ActionIcon c={'orange'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>JavaScript</Title>
                    <Group gap={'xs'}>
                        <Title c={'yellow'} order={3}>5</Title>
                        <ActionIcon c={'yellow'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Kotlin</Title>
                    <Group gap={'xs'}>
                        <Title c={'violet'} order={3}>7</Title>
                        <ActionIcon c={'violet'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Objective-C</Title>
                    <Group gap={'xs'}>
                        <Title c={'cyan'} order={3}>16</Title>
                        <ActionIcon c={'cyan'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Python</Title>
                    <Group gap={'xs'}>
                        <Title c={'indigo'} order={3}>10</Title>
                        <ActionIcon c={'indigo'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>Swift</Title>
                    <Group gap={'xs'}>
                        <Title c={'orange'} order={3}>12</Title>
                        <ActionIcon c={'orange'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
            <Card p={'lg'} radius={'xl'} shadow={'lg'} withBorder>
                <Group justify={'space-between'}>
                    <Title order={3}>TypeScript</Title>
                    <Group gap={'xs'}>
                        <Title c={'blue'} order={3}>5</Title>
                        <ActionIcon c={'blue'} variant={'transparent'}>
                            <IconCalendarClock />
                        </ActionIcon>
                    </Group>
                </Group>
            </Card>
        </SimpleGrid>
    </Stack>
}
function FooterCopyright() {
    const date = new Date()

    return <Text ta={'center'}>&copy; {date.getFullYear()} Jarrod Norwell</Text>
}

export default function Home() {
    return <MantineProvider defaultColorScheme={'auto'} theme={{ ...DEFAULT_THEME }}>
        <Container py={'xl'} size={'lg'}>
            <HeaderSocialMedia />
            <Space h={'xl'} />
            <HeaderTitleSubtitle />
            <Space h={'xl'} />
            <MainAbout />
            <Space h={'xl'} />
            <MainExperienceCompanies />
            <Space h={'xl'} />
            <MainExperienceLanguages />
            <Space h={'xl'} />
            <MainProjectsApplications />
            <Space h={'xl'} />
            <FooterCopyright />
        </Container>
    </MantineProvider>
}

/*
import '@mantine/core/styles.css';
import { ActionIcon, Container, Flex, Group, MantineProvider, Stack, Text, Title, Avatar, SimpleGrid, Menu, Tooltip, Anchor, Center, Space, Button } from '@mantine/core';
import { theme } from '../theme';
import { IconBrandCpp, IconBrandCss3, IconBrandGithub, IconBrandHtml5, IconBrandJavascript, IconBrandKotlin, IconBrandPython, IconBrandReddit, IconBrandSwift, IconBrandTwitch, IconBrandTwitter, IconBrandTypescript, IconPlus, IconQuestionMark } from '@tabler/icons-react';
import { useDisclosure, useOs } from '@mantine/hooks';

interface CompanyProp {
    colour: string
    icon?: string
    initials?: string
    radius: string | number
    title: string
    url?: string

    details?: string
}

function CompanyElement(prop: CompanyProp) {
    if (prop.details) {
        return (
            <Tooltip label={
                <Stack gap={0}>
                    <Text>{prop.title}</Text>
                    <Text c={'dimmed'} size={'sm'}>{prop.url}</Text>
                </Stack>
            }>
                <Anchor underline={'never'}>
                    <Popover radius={'xl'} shadow={'md'} withArrow>
                        <Popover.Target>
                            <Avatar color={prop.colour} radius={prop.radius} size={'md'} src={`/${prop.icon}.png`}>{prop.initials}</Avatar>
                        </Popover.Target>

                        <Popover.Dropdown>
                            <Text size={'sm'}>{prop.details}</Text>
                        </Popover.Dropdown>
                    </Popover>
                </Anchor>
            </Tooltip>
        )
    } else {
        return (
            <Tooltip label={
                <Stack gap={0}>
                    <Text>{prop.title}</Text>
                    <Text c={'dimmed'} size={'sm'}>{prop.url}</Text>
                </Stack>
            }>
                <Anchor href={prop.url ? `https://${prop.url}` : undefined} target={prop.url ? '_self' : undefined} underline={'never'}>
                    <Avatar color={prop.colour} radius={prop.radius} size={'md'} src={`/${prop.icon}.png`}>{prop.initials}</Avatar>
                </Anchor>
            </Tooltip>
        )
    }
}

export default function Home() {
    const [opened, { toggle }] = useDisclosure(true)

    return (
        <MantineProvider theme={{ ...theme, primaryColor: 'indigo' }} forceColorScheme={'light'}>
            <Container h={'100dvh'}>
                <Flex align={'center'} direction={'column'} h={'100%'} justify={'center'} w={'100%'}>
                    <Group>
                        {
                            [
                                { colour: 'dimmed', icon: <IconBrandGithub />, title: 'GitHub', url: 'github.com/jarrodnorwell' },
                                { colour: 'red', icon: <IconBrandReddit />, title: 'Reddit', url: 'reddit.com/u/antique_codes' },
                                { colour: 'violet', icon: <IconBrandTwitch />, title: 'Twitch', url: 'twitch.tv/antique_codes' },
                                { colour: 'blue', icon: <IconBrandTwitter />, title: 'Twitter', url: 'twitter.com/antique_codes' }
                            ].map((element) => (
                                <Tooltip label={
                                    <Stack gap={0}>
                                        <Text>{element.title}</Text>
                                        <Text c={'dimmed'} size={'sm'}>{element.url}</Text>
                                    </Stack>
                                }>
                                    <ActionIcon color={element.colour} component={'a'} href={`https://${element.url}`} size={'md'} variant={'transparent'}>
                                        {element.icon}
                                    </ActionIcon>
                                </Tooltip>
                            ))
                        }
                    </Group>

                    <Space h={'xl'} />

                    <Stack>
                        <Title order={1} ta={'center'}>Jarrod Norwell</Title>
                        <Text c={'dimmed'} ta={'center'}>
                            Jarrod is a 28-year-old, self-taught software developer based in Perth, Western Australia, with more than 16 years of programming experience spanning approximately 9 programming languages
                        </Text>
                    </Stack>

                    <Space h={'xl'} />

                    <Center>
                        <SimpleGrid cols={['android', 'ios'].includes(useOs()) ? 4 : 8}>
                            {
                                [
                                    { icon: 'alune/alune_square', title: 'Alune', url: '/apps/alune' },
                                    { icon: 'colourcam/colourcam_square', title: 'ColourCam', url: '/apps/colourcam' },
                                    { icon: 'folium/small_square', title: 'Folium', url: '/apps/folium' },
                                    //{ icon: 'fuely/fuely_square', title: 'Fuely', url: '/apps/fuely' },
                                    { icon: 'lavvy/lavvy_square', title: 'Lavvy', url: '/apps/lavvy' },
                                    { icon: 'loca/loca_square', title: 'Loca', url: '/apps/loca' },
                                    { icon: 'keyr/keyr_square', title: 'Keyr', url: '/apps/keyr' },
                                    { icon: 'vion/vion_square', title: 'Vion', url: '/apps/vion' }
                                ].map((element) => (
                                    <Tooltip label={
                                        <Stack gap={0}>
                                            <Text>{element.title}</Text>
                                            <Text c={'dimmed'} size={'sm'}>{`${window.location.host}${element.url}`}</Text>
                                        </Stack>
                                    }>
                                        <Anchor href={`${element.url}`} target='_self' underline={'never'}>
                                            <Avatar radius={'md'} size={'md'} src={`/${element.icon}.png`} />
                                        </Anchor>
                                    </Tooltip>
                                ))
                            }

                            <Menu>
                                <Menu.Target>
                                    <Anchor>
                                        <Avatar color={'gray'} radius={'md'} size={'md'}>
                                            <IconPlus />
                                        </Avatar>
                                    </Anchor>
                                </Menu.Target>

                                <Menu.Dropdown>
                                    <Menu.Sub>
                                        <Menu.Sub.Target>
                                            <Menu.Sub.Item>Emulation</Menu.Sub.Item>
                                        </Menu.Sub.Target>

                                        <Menu.Sub.Dropdown>
                                            <Menu.Sub>
                                                <Menu.Sub.Target>
                                                    <Menu.Sub.Item>Nintendo</Menu.Sub.Item>
                                                </Menu.Sub.Target>

                                                <Menu.Sub.Dropdown>
                                                    <Menu.Item>3DS</Menu.Item>
                                                    <Menu.Item>Switch</Menu.Item>
                                                </Menu.Sub.Dropdown>
                                            </Menu.Sub>

                                            <Menu.Sub>
                                                <Menu.Sub.Target>
                                                    <Menu.Sub.Item>Sony</Menu.Sub.Item>
                                                </Menu.Sub.Target>

                                                <Menu.Sub.Dropdown>
                                                    <Menu.Item>PlayStation 1</Menu.Item>
                                                </Menu.Sub.Dropdown>
                                            </Menu.Sub>
                                        </Menu.Sub.Dropdown>
                                    </Menu.Sub>
                                </Menu.Dropdown>
                            </Menu>
                        </SimpleGrid>
                    </Center>

                    <div hidden={opened}>
                        <Space h={'xl'} />

                        <Button onClick={toggle} radius={'xl'} size={'md'} variant={'light'}>{opened ? 'Show More' : 'Show Less'}</Button>

                        <Stack>
                            <Title order={2} ta={'center'}>Programming Languages</Title>

                            <SimpleGrid cols={['android', 'ios'].includes(useOs()) ? 5 : 10}>
                                {
                                    [
                                        { colour: 'gray', icon: <IconBrandCpp />, radius: 'md', title: 'C++', years: '7' },
                                        { colour: 'blue', icon: <IconBrandCss3 />, radius: 'md', title: 'CSS', years: '4' },
                                        { colour: 'orange', icon: <IconBrandHtml5 />, radius: 'md', title: 'HTML', years: '4' },
                                        { colour: 'yellow', icon: <IconBrandJavascript />, radius: 'md', title: 'JavaScript', years: '4' },
                                        { colour: 'violet', icon: <IconBrandKotlin />, radius: 'md', title: 'Kotlin', years: '6' },
                                        { colour: 'gray', icon: <IconQuestionMark />, radius: 'md', title: 'Objective-C', years: '13' },
                                        { colour: 'gray', icon: <IconBrandPython />, radius: 'md', title: 'Python', years: '9' },
                                        { colour: 'orange', icon: <IconBrandSwift />, radius: 'md', title: 'Swift', years: '11' },
                                        { colour: 'blue', icon: <IconBrandTypescript />, radius: 'md', title: 'TypeScript', years: '4' }
                                    ].map((element) => (
                                        <Tooltip label={
                                            <Stack gap={0}>
                                                <Text>{element.title}</Text>
                                                <Text c={'dimmed'} size={'sm'}>{`${element.years} years`}</Text>
                                            </Stack>
                                        }>
                                            <Avatar color={element.colour} radius={element.radius} size={'md'} src={`/${element.icon}.png`}>{element.icon}</Avatar>
                                        </Tooltip>
                                    ))
                                }

                                <Avatar color={'gray'} radius={'md'} size={'md'}>
                                    <IconPlus />
                                </Avatar>
                            </SimpleGrid>
                        </Stack>
                    </div>
                </Flex>
            </Container>
        </MantineProvider>
    )
}*/