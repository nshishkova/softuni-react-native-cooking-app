import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import colors from '../theme/colors';
import { getImageUri } from '../utils/file.utils';

const WHITE = '#FFFFFF';

export default function PhotoPicker({
    onChange,
    uri,
    // true while the photo is being uploaded to the server
    uploading = false,
}) {

    const [picking, setPicking] = useState(null);

    const pickImage = async (source) => {
        setPicking(source);

        try {
            const permissionResult = source === 'camera'
                ? await ImagePicker.requestCameraPermissionsAsync()
                : await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (permissionResult.granted === false) {
                Alert.alert(`Permission to access ${source} is required!`);
                return;
            }

            const options = {
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            };

            const result = source === 'camera'
                ? await ImagePicker.launchCameraAsync(options)
                : await ImagePicker.launchImageLibraryAsync(options);

            if (result.canceled) {
                return;
            }

            onChange(result.assets[0].uri);
        } catch (error) {
            console.error('Failed to pick image:', error);
            Alert.alert('Could not open ' + source, 'Please try again.');
        } finally {
            setPicking(null);
        }
    };

    const chooseFromGalleryHandler = () => pickImage('gallery');
    const takePhotoHandler = () => pickImage('camera');

    if (uri) {
        return (
            <View style={styles.previewContainer}>
                <Image source={{ uri: getImageUri(uri) }} style={styles.preview} />

                {uploading ? (
                    <View style={styles.uploadingOverlay}>
                        <ActivityIndicator size="large" color={WHITE} />
                        <Text style={styles.uploadingText}>Uploading photo...</Text>
                    </View>
                ) : (
                    <View style={styles.previewActions}>
                        <TouchableOpacity
                            style={styles.previewButton}
                            activeOpacity={0.8}
                            onPress={chooseFromGalleryHandler}
                            disabled={!!picking}
                        >
                            {picking === 'gallery' ? (
                                <ActivityIndicator size="small" color={colors.coralDark} />
                            ) : (
                                <Text style={styles.previewButtonText}>🔄  Change</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.previewButton}
                            activeOpacity={0.8}
                            onPress={() => onChange(null)}
                            disabled={!!picking}
                        >
                            <Text style={styles.previewButtonText}>🗑️  Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    }

    return (
        <View style={styles.picker}>
            <Text style={styles.icon}>📷</Text>
            <Text style={styles.title}>Add a photo</Text>
            <Text style={styles.hint}>Take a picture or choose from gallery</Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.actionButton}
                    activeOpacity={0.8}
                    onPress={takePhotoHandler}
                    disabled={!!picking}
                >
                    {picking === 'camera' ? (
                        <ActivityIndicator size="small" color={WHITE} />
                    ) : (
                        <Text style={styles.actionText}>📸  Camera</Text>
                    )}
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.actionButton, styles.actionButtonOutline]}
                    activeOpacity={0.8}
                    onPress={chooseFromGalleryHandler}
                    disabled={!!picking}
                >
                    {picking === 'gallery' ? (
                        <ActivityIndicator size="small" color={colors.coralDark} />
                    ) : (
                        <Text style={[styles.actionText, styles.actionTextOutline]}>🖼️  Gallery</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    picker: {
        borderRadius: 18,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: colors.coral,
        backgroundColor: colors.peachLight,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 22,
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    icon: {
        fontSize: 40,
        marginBottom: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.coralDark,
    },
    hint: {
        fontSize: 13,
        color: colors.textSecondary,
        marginTop: 4,
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 16,
    },
    actionButton: {
        minWidth: 110,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.coral,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderWidth: 1.5,
        borderColor: colors.coral,
    },
    actionButtonOutline: {
        backgroundColor: colors.surface,
    },
    actionText: {
        fontSize: 14,
        fontWeight: '700',
        color: WHITE,
    },
    actionTextOutline: {
        color: colors.coralDark,
    },
    previewContainer: {
        borderRadius: 18,
        overflow: 'hidden',
        marginBottom: 20,
        backgroundColor: colors.surface,
    },
    preview: {
        width: '100%',
        aspectRatio: 16 / 9,
    },
    previewActions: {
        position: 'absolute',
        right: 12,
        bottom: 12,
        flexDirection: 'row',
        gap: 8,
    },
    // Solid white buttons with a shadow stay visible on both light and dark photos
    previewButton: {
        minWidth: 90,
        minHeight: 32,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: WHITE,
        borderRadius: 16,
        paddingVertical: 7,
        paddingHorizontal: 12,
        shadowColor: '#000000',
        shadowOpacity: 0.25,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
    },
    previewButtonText: {
        fontSize: 13,
        fontWeight: '700',
        color: colors.text,
    },
    uploadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    uploadingText: {
        color: WHITE,
        fontSize: 14,
        fontWeight: '700',
    },
});