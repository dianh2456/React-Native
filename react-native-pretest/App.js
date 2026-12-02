import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    ScrollView,
    Keyboard
} from 'react-native';

export default function App() {
    const [noidung, setNoidung] = useState('');
    const [ketqua, setKetqua] = useState('');

    function luuNoiDung() {
        let text = noidung.trim();

        if (text !== '') {
            setKetqua(text);
            Keyboard.dismiss();
        }
    }

    function xoaNoiDung() {
        setNoidung('');
        setKetqua('');
        Keyboard.dismiss();
    }

    return ( <
        ScrollView style = { styles.container }
        contentContainerStyle = { styles.content }
        keyboardShouldPersistTaps = "handled" >
        <
        StatusBar barStyle = "light-content" / >

        { /* Hình trang trí vũ trụ */ } <
        View style = { styles.space } >
        <
        View style = { styles.glow }
        />

        <
        Text style = { styles.star1 } > ✦ < /Text> <
        Text style = { styles.star2 } > ✧ < /Text> <
        Text style = { styles.star3 } > ✦ < /Text> <
        Text style = { styles.star4 } > ✧ < /Text> <
        Text style = { styles.star5 } > · < /Text> <
        Text style = { styles.star6 } > ✦ < /Text> <
        Text style = { styles.star7 } > · < /Text>

        <
        View style = { styles.smallPlanet }
        />

        <
        View style = { styles.planet } >
        <
        View style = { styles.planetLine1 }
        /> <
        View style = { styles.planetLine2 }
        /> <
        View style = { styles.planetLine3 }
        /> <
        /View>

        <
        View style = { styles.ring }
        /> <
        /View>

        <
        Text style = { styles.brand } > GALAXY MEMO < /Text>

        <
        Text style = { styles.subtitle } >
        TRẠM LƯU KÝ ỨC <
        /Text>

        <
        View style = { styles.header } >
        <
        Text style = { styles.title } > Ghi nhớ nhanh < /Text>

        <
        View style = { styles.online } >
        <
        View style = { styles.dot }
        /> <
        Text style = { styles.onlineText } > Online < /Text> <
        /View> <
        /View>

        { /* Khu vực nhập nội dung */ } <
        View style = { styles.card } >
        <
        View style = { styles.cardHeader } >
        <
        View style = { styles.iconBox } >
        <
        Text style = { styles.icon } > ✦ < /Text> <
        /View>

        <
        View >
        <
        Text style = { styles.cardTitle } >
        Tín hiệu mới <
        /Text>

        <
        Text style = { styles.cardSubtitle } >
        Nhập thông tin cần lưu <
        /Text> <
        /View> <
        /View>

        <
        TextInput style = { styles.input }
        placeholder = "Hôm nay bạn muốn ghi nhớ điều gì?"
        placeholderTextColor = "#81799E"
        value = { noidung }
        onChangeText = { setNoidung }
        multiline /
        >

        <
        View style = { styles.inputFooter } >
        <
        Text style = { styles.smallText } >
        MEMO_01 <
        /Text>

        <
        Text style = { styles.count } > { noidung.length }
        ký tự <
        /Text> <
        /View> <
        /View>

        { /* Hai nút chức năng */ } <
        View style = { styles.buttons } >
        <
        TouchableOpacity style = { styles.saveButton }
        onPress = { luuNoiDung }
        activeOpacity = { 0.7 } >
        <
        Text style = { styles.saveText } > 🚀Lưu <
        /Text> <
        /TouchableOpacity>

        <
        TouchableOpacity style = { styles.deleteButton }
        onPress = { xoaNoiDung }
        activeOpacity = { 0.7 } >
        <
        Text style = { styles.deleteText } > ×Xóa <
        /Text> <
        /TouchableOpacity> <
        /View>

        { /* Khu vực hiển thị kết quả */ } <
        View style = { styles.resultBox } >
        <
        View style = { styles.resultHeader } >
        <
        Text style = { styles.resultTitle } > ◎Kho ký ức <
        /Text>

        <
        Text style = { styles.resultNumber } > { ketqua === '' ? '00' : '01' } <
        /Text> <
        /View>

        <
        View style = { styles.line }
        />

        <
        Text style = { styles.result } > {
            ketqua === '' ?
            'Chưa lưu nội dung' :
                'Nội dung đã lưu: ' + ketqua
        } <
        /Text>

        <
        Text style = { styles.status } > {
            ketqua === '' ?
            '○ Đang chờ tín hiệu' :
                '● Tín hiệu đã được lưu'
        } <
        /Text> <
        /View>

        <
        Text style = { styles.wave } > ────╱╲╱╲──────╱╲╱╲────
        <
        /Text>

        <
        Text style = { styles.footer } >
        Mỗi ý tưởng là một vì sao. <
        /Text>

        <
        Text style = { styles.version } >
        GALAXY MEMO• V1 .0 <
        /Text> <
        /ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0C1024'
    },

    content: {
        padding: 22,
        paddingTop: 40,
        paddingBottom: 45
    },

    space: {
        height: 165,
        justifyContent: 'center',
        alignItems: 'center'
    },

    glow: {
        position: 'absolute',
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: '#211C49'
    },

    planet: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: '#9270DC',
        overflow: 'hidden',
        borderWidth: 3,
        borderColor: '#B79CF0'
    },

    planetLine1: {
        position: 'absolute',
        width: 140,
        height: 18,
        backgroundColor: '#C9A4EF',
        top: 20,
        left: -12,
        transform: [{ rotate: '-25deg' }]
    },

    planetLine2: {
        position: 'absolute',
        width: 140,
        height: 25,
        backgroundColor: '#7655C5',
        top: 52,
        left: -12,
        transform: [{ rotate: '-25deg' }]
    },

    planetLine3: {
        position: 'absolute',
        width: 140,
        height: 18,
        backgroundColor: '#B68BE5',
        top: 83,
        left: -12,
        transform: [{ rotate: '-25deg' }]
    },

    ring: {
        position: 'absolute',
        width: 200,
        height: 48,
        borderRadius: 100,
        borderWidth: 5,
        borderColor: '#DAC7FF',
        transform: [{ rotate: '-23deg' }]
    },

    smallPlanet: {
        position: 'absolute',
        right: 35,
        top: 20,
        width: 21,
        height: 21,
        backgroundColor: '#8CDEEB',
        borderRadius: 15
    },

    star1: {
        position: 'absolute',
        color: '#FFFFFF',
        left: 25,
        top: 18,
        fontSize: 19
    },

    star2: {
        position: 'absolute',
        color: '#D8B4FE',
        right: 15,
        top: 80,
        fontSize: 20
    },

    star3: {
        position: 'absolute',
        color: '#FFD1F0',
        left: 20,
        bottom: 15,
        fontSize: 15
    },

    star4: {
        position: 'absolute',
        color: '#FFFFFF',
        left: 85,
        top: 5,
        fontSize: 12
    },

    star5: {
        position: 'absolute',
        color: '#FFFFFF',
        right: 65,
        bottom: 5,
        fontSize: 25
    },

    star6: {
        position: 'absolute',
        color: '#8CDEEB',
        right: 80,
        top: 2,
        fontSize: 10
    },

    star7: {
        position: 'absolute',
        color: '#FFFFFF',
        left: 10,
        top: 70,
        fontSize: 22
    },

    brand: {
        color: '#F3EDFF',
        fontSize: 28,
        fontWeight: 'bold',
        letterSpacing: 4,
        textAlign: 'center',
        marginTop: 10
    },

    subtitle: {
        color: '#ADA3D4',
        fontSize: 12,
        letterSpacing: 3,
        textAlign: 'center',
        marginTop: 7,
        marginBottom: 28
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },

    title: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold'
    },

    online: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    dot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#80E9C4',
        marginRight: 6
    },

    onlineText: {
        color: '#80E9C4',
        fontSize: 12
    },

    card: {
        backgroundColor: '#191D36',
        borderWidth: 1,
        borderColor: '#3D3864',
        borderRadius: 18,
        padding: 16
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15
    },

    iconBox: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: '#332C55',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12
    },

    icon: {
        color: '#BCA7FF',
        fontSize: 25
    },

    cardTitle: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },

    cardSubtitle: {
        color: '#958CB9',
        fontSize: 12,
        marginTop: 4
    },

    input: {
        minHeight: 110,
        backgroundColor: '#101428',
        borderWidth: 1,
        borderColor: '#393454',
        borderRadius: 10,
        padding: 12,
        color: '#FFFFFF',
        fontSize: 15,
        textAlignVertical: 'top'
    },

    inputFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12
    },

    smallText: {
        fontSize: 11,
        color: '#958CB9',
        letterSpacing: 1
    },

    count: {
        fontSize: 12,
        color: '#BDAAFF'
    },

    buttons: {
        flexDirection: 'row',
        marginVertical: 18,
        gap: 12
    },

    saveButton: {
        flex: 3,
        backgroundColor: '#9475E8',
        borderRadius: 12,
        padding: 15
    },

    saveText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    deleteButton: {
        flex: 2,
        backgroundColor: '#261F3B',
        borderWidth: 1,
        borderColor: '#584368',
        borderRadius: 12,
        padding: 15
    },

    deleteText: {
        color: '#FFADC9',
        fontSize: 17,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    resultBox: {
        backgroundColor: '#131F32',
        borderWidth: 1,
        borderColor: '#34576B',
        borderRadius: 18,
        padding: 18
    },

    resultHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },

    resultTitle: {
        color: '#8CDEEB',
        fontSize: 17,
        fontWeight: 'bold'
    },

    resultNumber: {
        color: '#8CDEEB',
        fontSize: 26,
        fontWeight: 'bold'
    },

    line: {
        height: 1,
        backgroundColor: '#34576B',
        marginVertical: 13
    },

    result: {
        color: '#ECF5FF',
        fontSize: 16,
        lineHeight: 25,
        minHeight: 50
    },

    status: {
        color: '#8CDEEB',
        fontSize: 12,
        marginTop: 15
    },

    wave: {
        color: '#64578E',
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20
    },

    footer: {
        color: '#ADA3D4',
        fontSize: 13,
        fontStyle: 'italic',
        textAlign: 'center',
        marginTop: 12
    },

    version: {
        color: '#645C81',
        fontSize: 10,
        letterSpacing: 2,
        textAlign: 'center',
        marginTop: 12
    }
});