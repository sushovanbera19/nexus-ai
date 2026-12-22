import React from 'react';
import { View } from 'react-native';

import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createStyles from '../../styles/ProjectStyles';
import Icon from '../common/Icon';

// The icon of a project, in the colour of that project
const ProjectTile = ({ project, size = 40 }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);

    return (
        <View
            style={[
                styles.tile,
                {
                    width: size,
                    height: size,
                    borderRadius: Math.round(size * 0.2),
                },
            ]}
        >
            <Icon
                name={project.icon}
                size={Math.round(size * 0.52)}
                color={colors.project[project.color] || colors.project.grey}
            />
        </View>
    );
};

export default ProjectTile;
