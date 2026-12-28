import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const savingsGoals = [
  { name: 'Emergency fund', saved: 850, target: 1500, color: '#8C78F6' },
  { name: 'New laptop', saved: 420, target: 1000, color: '#E8A6C8' },
];

const transactions = [
  { name: 'Monthly salary', detail: 'Today · Income', amount: '+$3,200.00', income: true, symbol: '+' },
  { name: 'Groceries', detail: 'Yesterday · Shopping', amount: '-$84.26', income: false, symbol: '−' },
  { name: 'Freelance project', detail: 'Dec 18 · Income', amount: '+$400.00', income: true, symbol: '+' },
];

const lessons = [
  { number: '01', title: 'Build your first budget', duration: '5 min read' },
  { number: '02', title: 'How to start saving', duration: '7 min read' },
  { number: '03', title: 'Understanding needs vs. wants', duration: '4 min read' },
];

function SectionHeading({ title, note }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {note ? <Text style={styles.sectionNote}>{note}</Text> : null}
    </View>
  );
}

function ProgressBar({ progress, color, accessibilityLabel }) {
  return (
    <View
      style={styles.progressTrack}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
    >
      <View
        style={[
          styles.progressFill,
          { width: `${Math.min(progress * 100, 100)}%`, backgroundColor: color },
        ]}
      />
    </View>
  );
}

function SummaryCard({ label, amount, symbol, tint, symbolColor }) {
  return (
    <View style={styles.summaryCard}>
      <View style={[styles.summaryIcon, { backgroundColor: tint }]}>
        <Text style={[styles.summarySymbol, { color: symbolColor }]}>{symbol}</Text>
      </View>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryAmount}>{amount}</Text>
    </View>
  );
}

function SavingsGoal({ name, saved, target, color }) {
  const progress = saved / target;

  return (
    <View style={styles.goal}>
      <View style={styles.goalTopline}>
        <Text style={styles.goalName}>{name}</Text>
        <Text style={styles.goalPercent}>{Math.round(progress * 100)}%</Text>
      </View>
      <ProgressBar
        progress={progress}
        color={color}
        accessibilityLabel={`${name} progress`}
      />
      <Text style={styles.goalAmount}>
        <Text style={styles.goalSaved}>${saved.toLocaleString()}</Text>
        {'  of  '}
        ${target.toLocaleString()}
      </Text>
    </View>
  );
}

function TransactionRow({ name, detail, amount, income, symbol }) {
  return (
    <View style={styles.transactionRow}>
      <View style={[styles.transactionIcon, income ? styles.incomeIcon : styles.expenseIcon]}>
        <Text style={[styles.transactionSymbol, income ? styles.incomeText : styles.expenseText]}>
          {symbol}
        </Text>
      </View>
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionName}>{name}</Text>
        <Text style={styles.transactionDetail}>{detail}</Text>
      </View>
      <Text style={[styles.transactionAmount, income ? styles.incomeText : styles.expenseText]}>
        {amount}
      </Text>
    </View>
  );
}

function LessonRow({ number, title, duration, isLast }) {
  return (
    <View style={[styles.lessonRow, isLast && styles.lastLessonRow]}>
      <View style={styles.lessonNumber}>
        <Text style={styles.lessonNumberText}>{number}</Text>
      </View>
      <View style={styles.lessonInfo}>
        <Text style={styles.lessonTitle}>{title}</Text>
        <Text style={styles.lessonDuration}>{duration}</Text>
      </View>
      <Text style={styles.lessonArrow}>›</Text>
    </View>
  );
}

export default function FinanceDashboard() {
  const budgetSpent = 1245;
  const monthlyBudget = 1800;
  const budgetProgress = budgetSpent / monthlyBudget;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>YOUR MONEY, YOUR FUTURE</Text>
            <Text style={styles.title}>Financial Literacy</Text>
            <Text style={styles.welcome}>Small steps today, stronger finances tomorrow.</Text>
          </View>
          <View style={styles.headerMark}>
            <Text style={styles.headerMarkText}>✦</Text>
          </View>
        </View>

        <View style={styles.balanceCard}>
          <View style={styles.balanceTopline}>
            <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
            <View style={styles.monthBadge}>
              <Text style={styles.monthBadgeText}>THIS MONTH</Text>
            </View>
          </View>
          <Text style={styles.balanceAmount}>$4,820.50</Text>
          <Text style={styles.balanceCaption}>You’re doing great — keep it up!</Text>
          <View style={styles.balanceDecoration} />
        </View>

        <View style={styles.summaryRow}>
          <SummaryCard
            label="Total income"
            amount="$3,600"
            symbol="↗"
            tint="#E9E4FF"
            symbolColor="#745DE0"
          />
          <SummaryCard
            label="Total expenses"
            amount="$1,245"
            symbol="↘"
            tint="#FBE8F1"
            symbolColor="#C76794"
          />
        </View>

        <View style={styles.section}>
          <SectionHeading title="Monthly budget" note="December" />
          <View style={styles.card}>
            <View style={styles.budgetTopline}>
              <View>
                <Text style={styles.cardEyebrow}>SPENT SO FAR</Text>
                <Text style={styles.budgetSpent}>${budgetSpent.toLocaleString()}</Text>
              </View>
              <Text style={styles.budgetOf}>of ${monthlyBudget.toLocaleString()}</Text>
            </View>
            <ProgressBar
              progress={budgetProgress}
              color="#8873EE"
              accessibilityLabel="Monthly budget used"
            />
            <View style={styles.budgetBottomline}>
              <Text style={styles.budgetPercent}>{Math.round(budgetProgress * 100)}% used</Text>
              <Text style={styles.budgetRemaining}>${(monthlyBudget - budgetSpent).toLocaleString()} left</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading title="Savings goals" note="2 goals" />
          <View style={styles.card}>
            {savingsGoals.map((goal, index) => (
              <View key={goal.name} style={index > 0 ? styles.goalDivider : null}>
                <SavingsGoal {...goal} />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading title="Recent transactions" note="Latest" />
          <View style={styles.card}>
            {transactions.map((transaction, index) => (
              <View key={`${transaction.name}-${transaction.detail}`}>
                <TransactionRow {...transaction} />
                {index < transactions.length - 1 ? <View style={styles.rowDivider} /> : null}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading title="Learn & grow" note="Beginner friendly" />
          <View style={styles.card}>
            {lessons.map((lesson, index) => (
              <LessonRow
                key={lesson.number}
                {...lesson}
                isLast={index === lessons.length - 1}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F6FC',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  eyebrow: {
    color: '#8D83A4',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 6,
  },
  title: {
    color: '#29233A',
    fontSize: 25,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  welcome: {
    color: '#817B8F',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
    maxWidth: 270,
  },
  headerMark: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: '#EEE9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  headerMarkText: {
    color: '#806BE8',
    fontSize: 22,
  },
  balanceCard: {
    backgroundColor: '#7562D8',
    borderRadius: 22,
    padding: 21,
    marginBottom: 14,
    overflow: 'hidden',
  },
  balanceTopline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#E5DFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  monthBadge: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  monthBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.8,
    marginTop: 13,
  },
  balanceCaption: {
    color: '#E5DFFF',
    fontSize: 12,
    marginTop: 5,
  },
  balanceDecoration: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 22,
    borderColor: 'rgba(255,255,255,0.07)',
    right: -37,
    bottom: -61,
  },
  summaryRow: {
    flexDirection: 'row',
    marginHorizontal: -6,
    marginBottom: 8,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginHorizontal: 6,
    minHeight: 124,
  },
  summaryIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summarySymbol: {
    fontSize: 18,
    fontWeight: '700',
  },
  summaryLabel: {
    color: '#8B8597',
    fontSize: 11,
  },
  summaryAmount: {
    color: '#302A40',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 5,
  },
  section: {
    marginTop: 19,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    color: '#302A40',
    fontSize: 17,
    fontWeight: '700',
  },
  sectionNote: {
    color: '#8776D7',
    fontSize: 11,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  cardEyebrow: {
    color: '#918A9E',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  budgetTopline: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  budgetSpent: {
    color: '#302A40',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4,
  },
  budgetOf: {
    color: '#8B8597',
    fontSize: 12,
    marginBottom: 4,
  },
  progressTrack: {
    height: 9,
    borderRadius: 10,
    backgroundColor: '#F0EDF6',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  budgetBottomline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  budgetPercent: {
    color: '#8B8597',
    fontSize: 11,
  },
  budgetRemaining: {
    color: '#6655BF',
    fontSize: 11,
    fontWeight: '700',
  },
  goal: {
    paddingVertical: 2,
  },
  goalDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F1EFF5',
    marginTop: 15,
    paddingTop: 15,
  },
  goalTopline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  goalName: {
    color: '#393348',
    fontSize: 13,
    fontWeight: '600',
  },
  goalPercent: {
    color: '#81769F',
    fontSize: 11,
    fontWeight: '600',
  },
  goalAmount: {
    color: '#9A94A5',
    fontSize: 11,
    marginTop: 8,
  },
  goalSaved: {
    color: '#554B6D',
    fontWeight: '700',
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
    minHeight: 54,
  },
  transactionIcon: {
    width: 36,
    height: 36,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  incomeIcon: {
    backgroundColor: '#E9F6EE',
  },
  expenseIcon: {
    backgroundColor: '#FBEAF1',
  },
  transactionSymbol: {
    fontSize: 18,
    fontWeight: '700',
  },
  incomeText: {
    color: '#4C9A6A',
  },
  expenseText: {
    color: '#C66D91',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    color: '#393348',
    fontSize: 12,
    fontWeight: '600',
  },
  transactionDetail: {
    color: '#9A94A5',
    fontSize: 10,
    marginTop: 4,
  },
  transactionAmount: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 8,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F1EFF5',
    marginLeft: 47,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1EFF5',
  },
  lastLessonRow: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },
  lessonNumber: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#F0ECFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  lessonNumberText: {
    color: '#7966D4',
    fontSize: 10,
    fontWeight: '700',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    color: '#393348',
    fontSize: 12,
    fontWeight: '600',
  },
  lessonDuration: {
    color: '#9A94A5',
    fontSize: 10,
    marginTop: 4,
  },
  lessonArrow: {
    color: '#AAA3BA',
    fontSize: 25,
    marginLeft: 8,
  },
});