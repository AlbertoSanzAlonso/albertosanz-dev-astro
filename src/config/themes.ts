// Theme configuration with 5 IDE-inspired themes
export interface Theme {
    id: string;
    name: string;
    icon: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        surface: string;
        text: string;
        textSecondary: string;
        border: string;
    };
}

export const themes: Theme[] = [
    {
        id: 'vscode-dark',
        name: 'VS Code Dark+',
        icon: '⚡',
        colors: {
            primary: '#007ACC',
            secondary: '#0098FF',
            accent: '#4EC9B0',
            background: '#1E1E1E',
            surface: '#252526',
            text: '#D4D4D4',
            textSecondary: '#858585',
            border: '#3E3E42',
        },
    },
    {
        id: 'monokai',
        name: 'Monokai',
        icon: '🎨',
        colors: {
            primary: '#F92672',
            secondary: '#FD971F',
            accent: '#A6E22E',
            background: '#272822',
            surface: '#3E3D32',
            text: '#F8F8F2',
            textSecondary: '#75715E',
            border: '#49483E',
        },
    },
    {
        id: 'dracula',
        name: 'Dracula',
        icon: '🧛',
        colors: {
            primary: '#BD93F9',
            secondary: '#FF79C6',
            accent: '#50FA7B',
            background: '#282A36',
            surface: '#44475A',
            text: '#F8F8F2',
            textSecondary: '#6272A4',
            border: '#6272A4',
        },
    },
    {
        id: 'github-dark',
        name: 'GitHub Dark',
        icon: '🐙',
        colors: {
            primary: '#58A6FF',
            secondary: '#1F6FEB',
            accent: '#56D364',
            background: '#0D1117',
            surface: '#161B22',
            text: '#C9D1D9',
            textSecondary: '#8B949E',
            border: '#30363D',
        },
    },
    {
        id: 'nord',
        name: 'Nord',
        icon: '❄️',
        colors: {
            primary: '#88C0D0',
            secondary: '#81A1C1',
            accent: '#A3BE8C',
            background: '#2E3440',
            surface: '#3B4252',
            text: '#ECEFF4',
            textSecondary: '#D8DEE9',
            border: '#4C566A',
        },
    },
];

export const defaultTheme = themes[0];
