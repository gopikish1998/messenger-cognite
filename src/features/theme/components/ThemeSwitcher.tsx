import { useTheme } from '../hooks/useTheme';

export const ThemeSwitcher = () => {
    const { theme, setTheme } = useTheme();

    return (
        <div className="theme-switcher">
            <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
                className="theme-select"
            >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
            </select>
        </div>
    );
};
