import React, { useState } from 'react';
import { Text, View } from 'react-native';

import CardGrid from '../../components/common/CardGrid';
import ConfirmModal from '../../components/common/ConfirmModal';
import LoadingState from '../../components/common/LoadingState';
import Notice from '../../components/common/Notice';
import SegmentedControl from '../../components/common/SegmentedControl';
import PageLayout from '../../components/layout/PageLayout';
import PlanCard from '../../components/plans/PlanCard';
import PlanUsage from '../../components/plans/PlanUsage';
import { useLayout } from '../../context/LayoutContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import plans, { findPlan, MONTHS_PAID_PER_YEAR } from '../../data/plans';
import useAppData from '../../hooks/useAppData';
import useResponsive from '../../hooks/useResponsive';
import createStyles from '../../styles/WorkspaceStyles';
import { countPlanUsage } from '../../utils/plans';

const billingChoices = [
    { id: 'monthly', title: 'Pay monthly' },
    { id: 'yearly', title: 'Pay yearly' },
];

// Four cards next to each other need a wide window
const FOUR_COLUMNS = 1360;

const Plans = () => {
    const styles = useThemedStyles(createStyles);
    const showToast = useToast();
    const { openPage } = useLayout();
    const { width } = useResponsive();
    const { data: account, setData: setAccount } = useAppData('account');
    const { data: chats } = useAppData('conversations');
    const { data: documents } = useAppData('documents');
    const { data: images } = useAppData('images');

    // null until someone chooses, then the page follows that choice
    const [chosenBilling, setChosenBilling] = useState(null);
    const [choosing, setChoosing] = useState(null);

    const isLoading = !account || !chats || !documents || !images;

    const isSignedIn = Boolean(account?.isSignedIn);
    const yourPlan = findPlan(isSignedIn ? account.planId : 'free');
    const billing = chosenBilling || account?.billing || 'monthly';

    // The text on the button, or null when there is nothing to change
    const buttonTitle = (plan) => {
        if (!isSignedIn) {
            return plan.monthlyPrice === 0 ? null : `Choose ${plan.name}`;
        }

        if (plan.id !== yourPlan.id) {
            return plan.monthlyPrice > yourPlan.monthlyPrice
                ? `Upgrade to ${plan.name}`
                : `Change to ${plan.name}`;
        }

        if (plan.monthlyPrice === 0 || billing === account.billing) {
            return null;
        }

        return billing === 'yearly' ? 'Change to yearly' : 'Change to monthly';
    };

    const choosePlan = (plan) => {
        if (!isSignedIn) {
            showToast('Log in first, then choose a plan.', 'info');
            openPage('/login');
            return;
        }

        setChoosing(plan);
    };

    const changePlan = () => {
        setAccount((previous) => ({ ...previous, planId: choosing.id, billing }));
        showToast(`You are on the ${choosing.name} plan now`);
        setChoosing(null);
    };

    return (
        <PageLayout
            title="Plans"
            subtitle="Choose how much you want to use Nexus AI."
            isSample={true}
        >
            <Notice text="Demo mode: no payment is taken. Prices and limits are examples, and the limits do not stop you yet." />

            {isLoading ? <LoadingState type="cards" count={4} /> : (
                <>
                    <View style={styles.section}>
                        <SegmentedControl
                            label="How to pay"
                            options={billingChoices}
                            value={billing}
                            onChange={setChosenBilling}
                        />
                        <Text style={styles.sectionText}>
                            {`Pay for a year and get ${12 - MONTHS_PAID_PER_YEAR} months free.`}
                        </Text>
                    </View>

                    <CardGrid desktop={width >= FOUR_COLUMNS ? 4 : 2}>
                        {plans.map((plan) => (
                            <PlanCard
                                key={plan.id}
                                plan={plan}
                                billing={billing}
                                isYourPlan={plan.id === yourPlan.id}
                                buttonTitle={buttonTitle(plan)}
                                onChoose={() => choosePlan(plan)}
                            />
                        ))}
                    </CardGrid>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle} role="heading" aria-level={2}>
                            {`What you use on ${yourPlan.name}`}
                        </Text>
                        <PlanUsage
                            plan={yourPlan}
                            used={countPlanUsage({ chats, documents, images })}
                        />
                    </View>
                </>
            )}

            <ConfirmModal
                isOpen={choosing !== null}
                title={`Change to ${choosing?.name}?`}
                message="This is a demo. No payment is taken and you do not need a card. You can change back any time."
                confirmLabel={`Use ${choosing?.name}`}
                onConfirm={changePlan}
                onClose={() => setChoosing(null)}
            />
        </PageLayout>
    );
};

export default Plans;
