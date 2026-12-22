import React from 'react';
import {
    KeyboardAvoidingView,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useThemedStyles } from '../../context/ThemeContext';
import useResponsive from '../../hooks/useResponsive';
import { maxContentWidth } from '../../styles/Layout';
import createStyles from '../../styles/PageStyles';
import SampleBadge from '../common/SampleBadge';
import PageHeader from './PageHeader';

// The frame of every page except the chat: header, scrolling and spacing.
// - isSample: shows the "Sample data" label
// - isFullHeight: for pages that scroll their own parts, like Notes
const PageLayout = ({
    title,
    subtitle,
    backTo,
    onBack,
    actions,
    isSample = false,
    isFullHeight = false,
    width = maxContentWidth,
    children,
}) => {
    const styles = useThemedStyles(createStyles);
    const insets = useSafeAreaInsets();
    const { isMobile } = useResponsive();

    // Phones show the label below the header, if the page scrolls as a whole
    const showsBadgeInHeader = isSample && (!isMobile || (isFullHeight && !onBack));

    return (
        <View style={styles.page}>
            <PageHeader
                title={title}
                subtitle={subtitle}
                backTo={backTo}
                onBack={onBack}
                width={isFullHeight ? undefined : width}
                actions={(
                    <>
                        {showsBadgeInHeader && <SampleBadge isCentered={true} />}
                        {actions}
                    </>
                )}
            />

            <KeyboardAvoidingView behavior="padding" style={styles.fullHeight}>
                {isFullHeight ? children : (
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={[
                            styles.content,
                            isMobile && styles.contentMobile,
                            {
                                maxWidth: isMobile ? undefined : width,
                                paddingBottom: insets.bottom + 40,
                            },
                        ]}
                        keyboardShouldPersistTaps="handled"
                    >
                        {isMobile && (subtitle || isSample) && (
                            <View style={styles.intro}>
                                {subtitle && (
                                    <Text style={styles.introText}>
                                        {subtitle}
                                    </Text>
                                )}

                                {isSample && <SampleBadge />}
                            </View>
                        )}

                        {children}
                    </ScrollView>
                )}
            </KeyboardAvoidingView>
        </View>
    );
};

export default PageLayout;
