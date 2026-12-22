import React from 'react';
import { Text, View } from 'react-native';

import { limitNames } from '../../data/plans';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import createPlanStyles from '../../styles/PlanStyles';
import createStyles from '../../styles/WorkspaceStyles';
import { formatNumber, formatRupees, planPrice } from '../../utils/plans';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Icon from '../common/Icon';

const limitText = (limit, value) => {
    if (value === null) {
        return `Unlimited ${limit.many.replace(/ a (day|month)$/, '')}`;
    }

    return `${formatNumber(value)} ${value === 1 ? limit.one : limit.many}`;
};

// One subscription plan with its price and what you get
const PlanCard = ({ plan, billing, isYourPlan, buttonTitle, onChoose }) => {
    const { colors } = useTheme();
    const styles = useThemedStyles(createStyles);
    const planStyles = useThemedStyles(createPlanStyles);

    const features = [
        ...limitNames.map((limit) => limitText(limit, plan.limits[limit.id])),
        ...plan.extras,
    ];

    return (
        <View style={[styles.card, isYourPlan && styles.cardSelected]}>
            <View style={styles.cardHeader}>
                <View style={[styles.cardIcon, isYourPlan && styles.cardIconOnSelected]}>
                    <Icon name={plan.icon} size={22} color={colors.accent} />
                </View>

                <View style={styles.cardHeaderText}>
                    <Text style={styles.cardTitle} role="heading" aria-level={3}>
                        {plan.name}
                    </Text>
                </View>

                {isYourPlan && <Badge title="Your plan" icon="check" tone="success" isCentered={true} />}
            </View>

            <View style={planStyles.priceRow}>
                <Text style={planStyles.price}>
                    {formatRupees(planPrice(plan, billing))}
                </Text>
                {plan.monthlyPrice > 0 && (
                    <Text style={styles.cardSubtitle}>
                        {billing === 'yearly' ? 'a year' : 'a month'}
                    </Text>
                )}
            </View>

            <Text style={styles.cardText}>
                {plan.description}
            </Text>

            <View style={planStyles.featureList}>
                {features.map((feature) => (
                    <View key={feature} style={planStyles.feature}>
                        <View style={planStyles.featureIcon}>
                            <Icon name="check" size={16} color={colors.success} />
                        </View>
                        <Text style={planStyles.featureText}>
                            {feature}
                        </Text>
                    </View>
                ))}
            </View>

            <Button
                title={buttonTitle || 'Your plan now'}
                variant={buttonTitle ? 'primary' : 'secondary'}
                disabled={!buttonTitle}
                isFullWidth={true}
                onPress={onChoose}
            />
        </View>
    );
};

export default PlanCard;
