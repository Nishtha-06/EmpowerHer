import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Contact,
  ContactField,
  requestPermissionsAsync,
} from 'expo-contacts';
import { safetyRequest } from './safetyApi';
const { isValidPhoneNumber } = require('./contactValidation.cjs');

function getErrorDetails(error) {
  if (typeof error === 'string') {
    return error.trim();
  }
  if (!error || typeof error !== 'object') {
    return '';
  }

  return [error.code, error.message]
    .filter((part) => typeof part === 'string' && part.trim())
    .join(': ');
}

const COLORS = {
  background: '#F8F7FA',
  ink: '#292239',
  muted: '#777184',
  purple: '#67458D',
  border: '#EAE6EF',
  white: '#FFFFFF',
  green: '#43856A',
  paleGreen: '#EAF4EE',
  palePurple: '#F0EAF6',
  red: '#B54747',
};

function ActionButton({ label, onPress, secondary = false, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.actionButton,
        secondary && styles.secondaryButton,
        disabled && styles.disabledButton,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.actionButtonText, secondary && styles.secondaryButtonText]}>
        {label}
      </Text>
    </Pressable>
  );
}

function ContactForm({ contact, onCancel, onSave }) {
  const [pickedContact, setPickedContact] = useState(contact ? {
    id: contact.sourceContactId,
    name: contact.name,
    phones: [{ label: contact.phoneLabel, number: contact.phone }],
  } : null);
  const [name, setName] = useState(contact ? contact.name : '');
  const [phone, setPhone] = useState(contact ? contact.phone : '');
  const [selectedPhoneIndex, setSelectedPhoneIndex] = useState(0);
  const [relationship, setRelationship] = useState(contact ? contact.relationship : '');
  const [error, setError] = useState('');
  const [isPickingContact, setIsPickingContact] = useState(false);

  async function choosePhoneContact() {
    setIsPickingContact(true);
    setError('');
    let failedStep = 'open the phone contacts';

    try {
      if (Platform.OS === 'android') {
        const permission = await requestPermissionsAsync();
        if (!permission.granted) {
          setError(permission.canAskAgain
            ? 'Allow contacts permission to choose an emergency contact.'
            : 'Contacts permission is disabled. Enable it in your phone settings to choose a contact.');
          return;
        }
      }

      const selectedContact = await Contact.presentPicker();
      if (!selectedContact) {
        return;
      }

      failedStep = 'read the selected contact';
      const details = await selectedContact.getDetails([
        ContactField.FULL_NAME,
        ContactField.PHONES,
      ]);
      const phoneNumbers = (details.phones || []).filter(
        (phone) => phone.number && isValidPhoneNumber(phone.number),
      );

      if (phoneNumbers.length === 0) {
        setPickedContact(null);
        setError('That phone contact has no valid phone number. Choose another contact.');
        return;
      }

      setPickedContact({
        id: selectedContact.id,
        name: details.fullName || 'Unnamed contact',
        phones: phoneNumbers,
      });
      setSelectedPhoneIndex(0);
    } catch (pickError) {
      const details = getErrorDetails(pickError);
      setError(details
        ? `Could not ${failedStep}: ${details}`
        : `Could not ${failedStep}. Check Contacts permission in your phone settings and try again.`);
    } finally {
      setIsPickingContact(false);
    }
  }

  function submit() {
    const cleanRelationship = relationship.trim();
    const isWeb = Platform.OS === 'web';

    if (isWeb && (!name.trim() || !phone.trim() || !cleanRelationship)) {
      setError('Enter the contact name, phone number, and relationship.');
      return;
    }

    if (!isWeb && (
      !pickedContact
      || !pickedContact.phones[selectedPhoneIndex]
      || !cleanRelationship
    )) {
      setError('Choose a phone contact, select a number, and enter the relationship.');
      return;
    }

    const selectedPhone = isWeb
      ? { number: phone.trim(), label: '' }
      : pickedContact.phones[selectedPhoneIndex];
    if (!isValidPhoneNumber(selectedPhone.number)) {
      setError('The selected phone number must contain 7 to 15 digits.');
      return;
    }

    const selectedName = isWeb ? name.trim() : pickedContact.name;
    const newId = pickedContact
      ? `${pickedContact.id}:${selectedPhone.number}`
      : `manual-${Date.now()}`;
    onSave({
      id: contact ? contact.id : newId,
      sourceContactId: pickedContact ? pickedContact.id : undefined,
      name: selectedName,
      phone: selectedPhone.number,
      phoneLabel: selectedPhone.label || '',
      relationship: cleanRelationship,
    });
  }

  return (
    <View style={styles.form}>
      <Text style={styles.formTitle}>{contact ? 'Edit contact' : 'Add a contact'}</Text>
      <Text style={styles.formHint}>
        {Platform.OS === 'web'
          ? 'Enter a trusted person’s details. Browsers cannot access your device contacts.'
          : 'Select someone from your phone contacts. Only the chosen contact is added here.'}
      </Text>
      {Platform.OS === 'web' ? (
        <>
          <TextInput
            accessibilityLabel="Contact name"
            autoCapitalize="words"
            autoComplete="name"
            onChangeText={setName}
            placeholder="Full name"
            placeholderTextColor="#A29BAA"
            style={styles.input}
            value={name}
          />
          <TextInput
            accessibilityLabel="Contact phone number"
            autoComplete="tel"
            keyboardType="phone-pad"
            onChangeText={setPhone}
            placeholder="Phone number"
            placeholderTextColor="#A29BAA"
            style={styles.input}
            value={phone}
          />
        </>
      ) : (
        <>
          <ActionButton
            disabled={isPickingContact}
            label={isPickingContact ? 'Opening contacts…' : 'Choose from phone contacts'}
            onPress={choosePhoneContact}
            secondary
          />
          {pickedContact && (
            <View style={styles.pickedContact}>
              <Text style={styles.pickedContactName}>{pickedContact.name}</Text>
              <Text style={styles.pickedContactLabel}>Select a phone number</Text>
              {pickedContact.phones.map((phone, index) => (
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selectedPhoneIndex === index }}
                  key={`${phone.number}-${index}`}
                  onPress={() => setSelectedPhoneIndex(index)}
                  style={[
                    styles.phoneOption,
                    selectedPhoneIndex === index && styles.phoneOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.phoneOptionText,
                      selectedPhoneIndex === index && styles.phoneOptionTextSelected,
                    ]}
                  >
                    {phone.number}{phone.label ? `  ·  ${phone.label}` : ''}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </>
      )}
      <TextInput
        accessibilityLabel="Relationship to contact"
        autoCapitalize="words"
        onChangeText={setRelationship}
        placeholder="Relationship (for example, sister)"
        placeholderTextColor="#A29BAA"
        style={styles.input}
        value={relationship}
      />
      {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      <View style={styles.formActions}>
        <ActionButton label="Cancel" onPress={onCancel} secondary />
        <ActionButton label="Save contact" onPress={submit} />
      </View>
    </View>
  );
}

function ContactCard({ contact, onDelete, onEdit }) {
  return (
    <View style={styles.contactCard}>
      <View style={styles.contactAvatar}>
        <Text style={styles.contactInitial}>{contact.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.contactDetails}>
        <Text style={styles.contactName}>{contact.name}</Text>
        <Text style={styles.contactRelationship}>{contact.relationship}</Text>
        <Text style={styles.contactPhone}>{contact.phone}</Text>
      </View>
      <View style={styles.contactActions}>
        <Pressable accessibilityRole="button" onPress={onEdit} hitSlop={8}>
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onDelete} hitSlop={8}>
          <Text style={styles.deleteText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function SafetyModule({ apiBaseUrl = null, userId = null } = {}) {
  const [screen, setScreen] = useState('dashboard');
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [formVisible, setFormVisible] = useState(false);
  const [moduleError, setModuleError] = useState('');
  const [sosStatusMessage, setSosStatusMessage] = useState('');
  const [backendReady, setBackendReady] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!apiBaseUrl || !userId) {
      return;
    }

    let cancelled = false;
    safetyRequest({ apiBaseUrl, userId, path: '/api/safety/contacts' })
      .then((savedContacts) => {
        if (!cancelled) {
          setContacts(savedContacts);
          setBackendReady(true);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setModuleError(error.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [apiBaseUrl, userId]);

  async function saveContact(contact) {
    setIsSaving(true);
    setModuleError('');

    if (apiBaseUrl && userId) {
      try {
        const isExistingContact = contacts.some((item) => item.id === contact.id);
        const savedContact = await safetyRequest({
          apiBaseUrl,
          userId,
          path: `/api/safety/contacts${isExistingContact ? `/${contact.id}` : ''}`,
          method: isExistingContact ? 'PUT' : 'POST',
          body: contact,
        });
        setContacts((savedContacts) => {
          const exists = savedContacts.some((item) => item.id === savedContact.id);
          return exists
            ? savedContacts.map((item) => (item.id === savedContact.id ? savedContact : item))
            : [...savedContacts, savedContact];
        });
      } catch (error) {
        setModuleError(error.message);
        setIsSaving(false);
        return;
      }
    } else {
    setContacts((savedContacts) => {
      const exists = savedContacts.some((savedContact) => savedContact.id === contact.id);
      return exists
        ? savedContacts.map((savedContact) => (
          savedContact.id === contact.id ? contact : savedContact
        ))
        : [...savedContacts, contact];
    });
    }
    setFormVisible(false);
    setEditingContact(null);
    setIsSaving(false);
  }

  function confirmDelete(contact) {
    Alert.alert(
      'Remove emergency contact?',
      `${contact.name} will be removed from this session's contact list.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            setModuleError('');
            if (apiBaseUrl && userId) {
              try {
                await safetyRequest({
                  apiBaseUrl,
                  userId,
                  path: `/api/safety/contacts/${contact.id}`,
                  method: 'DELETE',
                });
              } catch (error) {
                setModuleError(error.message);
                return;
              }
            }
            setContacts((savedContacts) => (
              savedContacts.filter((savedContact) => savedContact.id !== contact.id)
            ));
          },
        },
      ],
    );
  }

  function openContactForm(contact = null) {
    setEditingContact(contact);
    setFormVisible(true);
  }

  function showUnavailableSos() {
    if (!apiBaseUrl || !userId) {
      setSosStatusMessage(
        'SOS is not connected to a backend. No emergency alert will be sent.',
      );
      return;
    }

    setModuleError('');
    setSosStatusMessage('');
    safetyRequest({
      apiBaseUrl,
      userId,
      path: '/api/safety/sos',
      method: 'POST',
      body: { message: 'User requested emergency help.' },
    })
      .then((result) => {
        setSosStatusMessage(
          result.status === 'provider_not_configured'
            ? 'SOS request recorded. No emergency alert was sent because no notification provider is configured.'
            : `SOS status: ${result.status}`,
        );
      })
      .catch((error) => setModuleError(error.message));
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          {screen === 'contacts' ? (
            <Pressable accessibilityRole="button" onPress={() => setScreen('dashboard')}>
              <Text style={styles.backLink}>‹  Safety</Text>
            </Pressable>
          ) : (
            <Text style={styles.eyebrow}>EMPOWERHER  /  PERSONAL SAFETY</Text>
          )}
          <Text style={styles.title}>
            {screen === 'contacts' ? 'Emergency contacts' : 'Your safety'}
          </Text>
          <Text style={styles.subtitle}>
            {screen === 'contacts'
              ? 'Keep trusted people easy to find.'
              : 'Your safety tools, all in one place.'}
          </Text>
        </View>

        {!!moduleError && (
          <View style={styles.errorNotice}>
            <Text accessibilityRole="alert" style={styles.errorNoticeText}>
              {moduleError}
            </Text>
          </View>
        )}
        {!!sosStatusMessage && (
          <View style={styles.notice}>
            <Text accessibilityRole="status" style={styles.noticeText}>
              {sosStatusMessage}
            </Text>
          </View>
        )}

        {screen === 'dashboard' ? (
          <>
            <View style={styles.notice}>
              <Text style={styles.noticeTitle}>
                {backendReady ? 'Backend connected' : 'Setup in progress'}
              </Text>
              <Text style={styles.noticeText}>
                {backendReady
                  ? 'Emergency contacts and SOS requests sync to the backend. No alert will be sent until a notification provider is configured.'
                  : 'Contacts are saved in memory for this session only. Configure a reachable backend to persist contacts and SOS requests.'}
              </Text>
            </View>

            <View style={styles.sosCard}>
              <View style={styles.sosCopy}>
                <Text style={styles.sosTitle}>Need urgent help?</Text>
                <Text style={styles.sosSubtitle}>
                  {backendReady
                    ? 'SOS requests are recorded; no alert is sent.'
                    : 'SOS is not connected yet.'}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={showUnavailableSos}
                style={({ pressed }) => [styles.sosButton, pressed && styles.pressed]}
              >
                <Text style={styles.sosButtonText}>SOS</Text>
              </Pressable>
              <Text style={styles.sosFootnote}>
                No alert will be sent from this prototype.
              </Text>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusCard}>
                <Text style={styles.statusLabel}>LOCATION</Text>
                <Text style={styles.statusValue}>Not sharing</Text>
                <Text style={styles.statusHint}>You control sharing</Text>
              </View>
              <View style={styles.statusCard}>
                <Text style={styles.statusLabel}>CHECK-IN</Text>
                <Text style={styles.statusValue}>No timer</Text>
                <Text style={styles.statusHint}>No active check-in</Text>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Trusted contacts</Text>
              <Pressable accessibilityRole="button" onPress={() => setScreen('contacts')}>
                <Text style={styles.linkText}>Manage</Text>
              </Pressable>
            </View>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <Text style={styles.summaryGlyph}>♡</Text>
              </View>
              <View style={styles.summaryCopy}>
                <Text style={styles.summaryTitle}>
                  {contacts.length === 0
                    ? 'No emergency contacts yet'
                    : `${contacts.length} ${contacts.length === 1 ? 'contact' : 'contacts'} added`}
                </Text>
                <Text style={styles.summaryText}>
                  Add people you trust to your safety plan.
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>

            <ActionButton label="Manage emergency contacts" onPress={() => setScreen('contacts')} />

            <Text style={styles.sectionTitle}>Recent activity</Text>
            <View style={styles.emptyActivity}>
              <Text style={styles.emptyActivityText}>Your safety activity will appear here.</Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.notice}>
              <Text style={styles.noticeTitle}>Session-only storage</Text>
              <Text style={styles.noticeText}>
                {backendReady
                  ? 'Contacts are saved in the backend for this development user.'
                  : 'These contacts are saved only in this session until the backend is connected.'}
              </Text>
            </View>
            <ActionButton label="+  Add emergency contact" onPress={() => openContactForm()} />
            {contacts.length === 0 ? (
              <View style={styles.emptyContacts}>
                <Text style={styles.emptyContactsTitle}>Your list is empty</Text>
                <Text style={styles.emptyContactsText}>
                  Add someone you trust. You can edit or remove contacts at any time.
                </Text>
              </View>
            ) : contacts.map((contact) => (
              <ContactCard
                contact={contact}
                key={contact.id}
                onDelete={() => confirmDelete(contact)}
                onEdit={() => openContactForm(contact)}
              />
            ))}
          </>
        )}
      </ScrollView>

      <Modal
        animationType="slide"
        onRequestClose={() => setFormVisible(false)}
        transparent
        visible={formVisible}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <ContactForm
              contact={editingContact}
              onCancel={() => setFormVisible(false)}
              onSave={saveContact}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 34 },
  header: { marginBottom: 20 },
  eyebrow: { color: COLORS.purple, fontSize: 10, fontWeight: '800', letterSpacing: 1.4 },
  backLink: { color: COLORS.purple, fontSize: 14, fontWeight: '700', marginBottom: 12 },
  title: { color: COLORS.ink, fontSize: 28, fontWeight: '800', marginTop: 7 },
  subtitle: { color: COLORS.muted, fontSize: 14, marginTop: 5 },
  notice: {
    backgroundColor: '#FFF8E9',
    borderColor: '#F0E2BF',
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
    padding: 14,
  },
  noticeTitle: { color: '#765B25', fontSize: 13, fontWeight: '800' },
  noticeText: { color: '#766A50', fontSize: 12, lineHeight: 18, marginTop: 4 },
  errorNotice: {
    backgroundColor: '#FDEEEE',
    borderColor: '#EBCACA',
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
    padding: 12,
  },
  errorNoticeText: { color: COLORS.red, fontSize: 12, lineHeight: 18 },
  sosCard: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 14,
    padding: 16,
  },
  sosCopy: { flex: 1 },
  sosTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '800' },
  sosSubtitle: { color: COLORS.muted, fontSize: 12, marginTop: 5 },
  sosButton: {
    alignItems: 'center',
    backgroundColor: '#F4E9E9',
    borderColor: '#E7CACA',
    borderRadius: 30,
    borderWidth: 1,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  sosButtonText: { color: COLORS.red, fontSize: 18, fontWeight: '900' },
  sosFootnote: { color: COLORS.red, fontSize: 11, marginTop: 12, width: '100%' },
  statusRow: { flexDirection: 'row', gap: 12, marginBottom: 25 },
  statusCard: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    padding: 14,
  },
  statusLabel: { color: COLORS.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  statusValue: { color: COLORS.ink, fontSize: 15, fontWeight: '800', marginTop: 10 },
  statusHint: { color: COLORS.muted, fontSize: 10, marginTop: 4 },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: { color: COLORS.ink, fontSize: 17, fontWeight: '800', marginBottom: 12 },
  linkText: { color: COLORS.purple, fontSize: 12, fontWeight: '700' },
  summaryCard: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 12,
    padding: 14,
  },
  summaryIcon: {
    alignItems: 'center',
    backgroundColor: COLORS.paleGreen,
    borderRadius: 13,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  summaryGlyph: { color: COLORS.green, fontSize: 23 },
  summaryCopy: { flex: 1, marginLeft: 12 },
  summaryTitle: { color: COLORS.ink, fontSize: 13, fontWeight: '800' },
  summaryText: { color: COLORS.muted, fontSize: 11, lineHeight: 16, marginTop: 3 },
  chevron: { color: COLORS.muted, fontSize: 25, marginLeft: 8 },
  actionButton: {
    alignItems: 'center',
    backgroundColor: COLORS.purple,
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 16,
    marginBottom: 22,
  },
  actionButtonText: { color: COLORS.white, fontSize: 13, fontWeight: '800' },
  secondaryButton: { backgroundColor: COLORS.palePurple },
  secondaryButtonText: { color: COLORS.purple },
  pressed: { opacity: 0.78 },
  emptyActivity: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 18,
    padding: 16,
  },
  emptyActivityText: { color: COLORS.muted, fontSize: 12 },
  emptyContacts: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 4,
    padding: 24,
  },
  emptyContactsTitle: { color: COLORS.ink, fontSize: 15, fontWeight: '800' },
  emptyContactsText: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 7, textAlign: 'center' },
  contactCard: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    marginTop: 12,
    padding: 13,
  },
  contactAvatar: {
    alignItems: 'center',
    backgroundColor: COLORS.palePurple,
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  contactInitial: { color: COLORS.purple, fontSize: 16, fontWeight: '800' },
  contactDetails: { flex: 1, marginHorizontal: 11 },
  contactName: { color: COLORS.ink, fontSize: 13, fontWeight: '800' },
  contactRelationship: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  contactPhone: { color: COLORS.ink, fontSize: 11, marginTop: 5 },
  contactActions: { alignItems: 'flex-end', gap: 10 },
  editText: { color: COLORS.purple, fontSize: 11, fontWeight: '700' },
  deleteText: { color: COLORS.red, fontSize: 11, fontWeight: '700' },
  modalBackdrop: {
    backgroundColor: 'rgba(24, 18, 31, 0.42)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30,
  },
  form: { gap: 11 },
  formTitle: { color: COLORS.ink, fontSize: 19, fontWeight: '800', marginBottom: 3 },
  formHint: { color: COLORS.muted, fontSize: 12, lineHeight: 18 },
  disabledButton: { opacity: 0.6 },
  pickedContact: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  pickedContactName: { color: COLORS.ink, fontSize: 14, fontWeight: '800' },
  pickedContactLabel: { color: COLORS.muted, fontSize: 11, marginTop: 7 },
  phoneOption: {
    borderColor: COLORS.border,
    borderRadius: 9,
    borderWidth: 1,
    marginTop: 7,
    padding: 10,
  },
  phoneOptionSelected: { backgroundColor: COLORS.palePurple, borderColor: COLORS.purple },
  phoneOptionText: { color: COLORS.ink, fontSize: 12 },
  phoneOptionTextSelected: { color: COLORS.purple, fontWeight: '700' },
  input: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 12,
    borderWidth: 1,
    color: COLORS.ink,
    fontSize: 14,
    minHeight: 48,
    paddingHorizontal: 13,
  },
  error: { color: COLORS.red, fontSize: 12 },
  formActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
});
