import React, { useState } from 'react';
import {
  X,
  Search,
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Gauge,
  MapPin,
  Calendar,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Volume2,
  VolumeX,
  SunDim,
  Compass,
  Eye,
  Clock,
  CheckCircle2,
} from 'lucide-react';

export interface HourlyPoint {
  time: string;
  temp: number;
  icon: 'cloud' | 'rain' | 'sun' | 'cloud-sun' | 'storm';
  rainChance: number;
}

export interface DayForecast {
  id: string;
  dayName: string; // 'Hôm nay', 'Ngày mai', 'Thứ Hai', ...
  dateLabel: string; // '22/08', '23/08', ...
  fullDate: string; // 'Thứ Bảy, 22 Tháng 8'
  temp: number;
  tempMin: number;
  tempMax: number;
  condition: string;
  statusText: string;
  description: string;
  studyTip: string;
  icon: 'cloud' | 'rain' | 'sun' | 'cloud-sun' | 'storm';
  rainChance: number;
  windSpeed: string;
  humidity: string;
  gust: string;
  uvIndex: string;
  airQuality: string;
  visibility: string;
  sunrise: string;
  sunset: string;
  hourly: HourlyPoint[];
}

export interface WeatherCity {
  id: string;
  name: string;
  country: string;
  region: string;
  days: DayForecast[];
}

const CITIES_DATA: WeatherCity[] = [
  {
    id: 'saigon',
    name: 'TP. Hồ Chí Minh',
    country: 'Việt Nam',
    region: 'Việt Nam / Miền Nam',
    days: [
      {
        id: '22-08',
        dayName: 'Hôm nay',
        dateLabel: '22/08',
        fullDate: 'Thứ Bảy, 22 Tháng 8',
        temp: 31,
        tempMin: 25,
        tempMax: 33,
        condition: 'Nắng Ấm & Mưa Rào Chiều',
        statusText: 'Nắng ráo ban ngày, mưa lofi chiều tà',
        description:
          'Nhiệt độ dễ chịu, nắng đẹp rạng rỡ từ sáng đến đầu giờ chiều. Khoảng 16:30 có cơn mưa rào ngắn làm dịu mát toàn thành phố.',
        studyTip: 'Học tập hăng say buổi sáng, thưởng thức tách cà phê ngắm mưa chiều.',
        icon: 'sun',
        rainChance: 65,
        windSpeed: '9 km/h',
        humidity: '75%',
        gust: '14 km/h',
        uvIndex: '9 (Rất cao)',
        airQuality: '42 (Tốt)',
        visibility: '10 km',
        sunrise: '05:46',
        sunset: '18:05',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '12:00', temp: 33, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 32, icon: 'cloud-sun', rainChance: 45 },
          { time: '18:00', temp: 28, icon: 'rain', rainChance: 75 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 30 },
        ],
      },
      {
        id: '23-08',
        dayName: 'Ngày mai',
        dateLabel: '23/08',
        fullDate: 'Chủ Nhật, 23 Tháng 8',
        temp: 32,
        tempMin: 26,
        tempMax: 34,
        condition: 'Nắng Đẹp Cuối Tuần',
        statusText: 'Trời quang đãng, gió mát nhẹ',
        description:
          'Bầu trời trong xanh tràn ngập ánh nắng, không khí sôi động thích hợp cho những buổi học nhóm hoặc workshop.',
        studyTip: 'Uống đủ nước và bổ sung năng lượng trong suốt các phiên tập trung.',
        icon: 'sun',
        rainChance: 30,
        windSpeed: '10 km/h',
        humidity: '70%',
        gust: '15 km/h',
        uvIndex: '10 (Rất cao)',
        airQuality: '38 (Tốt)',
        visibility: '12 km',
        sunrise: '05:46',
        sunset: '18:04',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 30, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 34, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 33, icon: 'sun', rainChance: 30 },
          { time: '18:00', temp: 29, icon: 'cloud-sun', rainChance: 35 },
          { time: '21:00', temp: 28, icon: 'cloud', rainChance: 20 },
        ],
      },
      {
        id: '24-08',
        dayName: 'Thứ Hai',
        dateLabel: '24/08',
        fullDate: 'Thứ Hai, 24 Tháng 8',
        temp: 30,
        tempMin: 25,
        tempMax: 32,
        condition: 'Mây Thay Đổi & Nắng Dịu',
        statusText: 'Khởi đầu tuần mới thuận lợi',
        description:
          'Bầu trời nhiều mây che bớt nắng gắt, thời tiết mát mẻ hơn tạo điều kiện tập trung tối đa cho công việc và học tập.',
        studyTip: 'Khởi đầu tuần mới với danh sách mục tiêu Pomodoro 50 phút.',
        icon: 'cloud-sun',
        rainChance: 40,
        windSpeed: '12 km/h',
        humidity: '72%',
        gust: '18 km/h',
        uvIndex: '8 (Rất cao)',
        airQuality: '40 (Tốt)',
        visibility: '11 km',
        sunrise: '05:46',
        sunset: '18:03',
        hourly: [
          { time: '06:00', temp: 25, icon: 'cloud-sun', rainChance: 15 },
          { time: '09:00', temp: 28, icon: 'cloud-sun', rainChance: 20 },
          { time: '12:00', temp: 32, icon: 'cloud-sun', rainChance: 30 },
          { time: '15:00', temp: 31, icon: 'rain', rainChance: 45 },
          { time: '18:00', temp: 28, icon: 'cloud', rainChance: 35 },
          { time: '21:00', temp: 26, icon: 'cloud', rainChance: 20 },
        ],
      },
      {
        id: '25-08',
        dayName: 'Thứ Ba',
        dateLabel: '25/08',
        fullDate: 'Thứ Ba, 25 Tháng 8',
        temp: 29,
        tempMin: 24,
        tempMax: 31,
        condition: 'Mưa Rào Rải Rác',
        statusText: 'Mưa rào nhẹ mát mẻ',
        description:
          'Độ ẩm cao kèm các cơn mưa rào ngắt quãng giúp xoa dịu cái nóng đô thị. Không khí trong lành, mát dịu.',
        studyTip: 'Bật âm thanh mưa Lofi và tập trung vào các chủ đề phức tạp.',
        icon: 'rain',
        rainChance: 70,
        windSpeed: '11 km/h',
        humidity: '82%',
        gust: '16 km/h',
        uvIndex: '6 (Cao)',
        airQuality: '30 (Rất tốt)',
        visibility: '9 km',
        sunrise: '05:46',
        sunset: '18:03',
        hourly: [
          { time: '06:00', temp: 25, icon: 'cloud', rainChance: 30 },
          { time: '09:00', temp: 27, icon: 'rain', rainChance: 60 },
          { time: '12:00', temp: 31, icon: 'rain', rainChance: 75 },
          { time: '15:00', temp: 29, icon: 'rain', rainChance: 70 },
          { time: '18:00', temp: 27, icon: 'cloud-sun', rainChance: 40 },
          { time: '21:00', temp: 26, icon: 'cloud', rainChance: 25 },
        ],
      },
      {
        id: '26-08',
        dayName: 'Thứ Tư',
        dateLabel: '26/08',
        fullDate: 'Thứ Tư, 26 Tháng 8',
        temp: 31,
        tempMin: 25,
        tempMax: 33,
        condition: 'Nắng Ấm & Gió Nhẹ',
        statusText: 'Thời tiết ổn định, quang mây',
        description:
          'Nắng vàng rực rỡ, gió Tây Nam thổi nhẹ mang lại cảm giác thoáng đãng và tích cực.',
        studyTip: 'Thời gian lý tưởng để ôn tập thẻ nhớ và mở rộng vốn từ.',
        icon: 'sun',
        rainChance: 25,
        windSpeed: '8 km/h',
        humidity: '68%',
        gust: '13 km/h',
        uvIndex: '9 (Rất cao)',
        airQuality: '36 (Tốt)',
        visibility: '12 km',
        sunrise: '05:47',
        sunset: '18:02',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '12:00', temp: 33, icon: 'sun', rainChance: 25 },
          { time: '15:00', temp: 32, icon: 'cloud-sun', rainChance: 30 },
          { time: '18:00', temp: 28, icon: 'cloud', rainChance: 20 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 10 },
        ],
      },
      {
        id: '27-08',
        dayName: 'Thứ Năm',
        dateLabel: '27/08',
        fullDate: 'Thứ Năm, 27 Tháng 8',
        temp: 32,
        tempMin: 26,
        tempMax: 34,
        condition: 'Nắng Trong & Gió Mát',
        statusText: 'Bầu trời thoáng đãng',
        description:
          'Một ngày tràn đầy năng lượng với nắng chan hòa và gió mát từ các nhánh sông Sài Gòn.',
        studyTip: 'Tận dụng khung giờ vàng 9:00 - 11:30 để hoàn thành bài tập khó.',
        icon: 'sun',
        rainChance: 20,
        windSpeed: '10 km/h',
        humidity: '66%',
        gust: '15 km/h',
        uvIndex: '10 (Rất cao)',
        airQuality: '40 (Tốt)',
        visibility: '13 km',
        sunrise: '05:47',
        sunset: '18:02',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 30, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 34, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 33, icon: 'sun', rainChance: 20 },
          { time: '18:00', temp: 29, icon: 'cloud-sun', rainChance: 25 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 15 },
        ],
      },
      {
        id: '28-08',
        dayName: 'Thứ Sáu',
        dateLabel: '28/08',
        fullDate: 'Thứ Sáu, 28 Tháng 8',
        temp: 31,
        tempMin: 25,
        tempMax: 33,
        condition: 'Mây Phủ & Nắng Dịu Cuối Tuần',
        statusText: 'Không khí thảnh thơi ngày cuối tuần',
        description:
          'Thời tiết thuận hòa, gió thổi nhẹ tạo cảm giác thư giãn cho ngày làm việc cuối tuần.',
        studyTip: 'Tổng kết lại chuỗi ngày học tập và lên kế hoạch cho tuần tới.',
        icon: 'cloud-sun',
        rainChance: 35,
        windSpeed: '9 km/h',
        humidity: '70%',
        gust: '14 km/h',
        uvIndex: '8 (Rất cao)',
        airQuality: '35 (Tốt)',
        visibility: '12 km',
        sunrise: '05:47',
        sunset: '18:01',
        hourly: [
          { time: '06:00', temp: 25, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 29, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 33, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 32, icon: 'sun', rainChance: 25 },
          { time: '18:00', temp: 29, icon: 'cloud-sun', rainChance: 20 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 10 },
        ],
      },
    ],
  },
  {
    id: 'hanoi',
    name: 'Hà Nội',
    country: 'Việt Nam',
    region: 'Việt Nam / Miền Bắc',
    days: [
      {
        id: '22-08',
        dayName: 'Hôm nay',
        dateLabel: '22/08',
        fullDate: 'Thứ Bảy, 22 Tháng 8',
        temp: 24,
        tempMin: 22,
        tempMax: 28,
        condition: 'Se Lạnh & Mây Mù Nhẹ',
        statusText: 'Trời dịu mát thích hợp học tập',
        description:
          'Thời tiết mùa thu Hà Nội se lạnh lý tưởng cho những buổi Deep Work tập trung cao độ. Gió đông bắc thổi nhẹ tạo cảm giác dễ chịu.',
        studyTip: 'Thời tiết 24°C là nhiệt độ vàng kích thích não bộ tỉnh táo nhất.',
        icon: 'cloud-sun',
        rainChance: 25,
        windSpeed: '12 km/h',
        humidity: '68%',
        gust: '18 km/h',
        uvIndex: '5 (Vừa)',
        airQuality: '45 (Tốt)',
        visibility: '10 km',
        sunrise: '05:41',
        sunset: '18:22',
        hourly: [
          { time: '06:00', temp: 22, icon: 'cloud', rainChance: 15 },
          { time: '09:00', temp: 24, icon: 'cloud-sun', rainChance: 20 },
          { time: '12:00', temp: 28, icon: 'sun', rainChance: 10 },
          { time: '15:00', temp: 27, icon: 'sun', rainChance: 15 },
          { time: '18:00', temp: 25, icon: 'cloud-sun', rainChance: 25 },
          { time: '21:00', temp: 23, icon: 'cloud', rainChance: 20 },
        ],
      },
      {
        id: '23-08',
        dayName: 'Ngày mai',
        dateLabel: '23/08',
        fullDate: 'Chủ Nhật, 23 Tháng 8',
        temp: 26,
        tempMin: 23,
        tempMax: 29,
        condition: 'Nắng Mùa Thu Trong Vắt',
        statusText: 'Nắng vàng mật ong, trời trong',
        description:
          'Gió heo may nhẹ nhàng thổi qua phố. Bầu trời xanh biếc không một gợn mây đen.',
        studyTip: 'Hãy ngồi gần cửa sổ đón ánh sáng tự nhiên để tăng sinh dopamine.',
        icon: 'sun',
        rainChance: 10,
        windSpeed: '9 km/h',
        humidity: '60%',
        gust: '14 km/h',
        uvIndex: '6 (Cao)',
        airQuality: '38 (Rất tốt)',
        visibility: '14 km',
        sunrise: '05:41',
        sunset: '18:21',
        hourly: [
          { time: '06:00', temp: 23, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 25, icon: 'sun', rainChance: 5 },
          { time: '12:00', temp: 29, icon: 'sun', rainChance: 10 },
          { time: '15:00', temp: 28, icon: 'sun', rainChance: 10 },
          { time: '18:00', temp: 26, icon: 'cloud-sun', rainChance: 15 },
          { time: '21:00', temp: 24, icon: 'cloud', rainChance: 5 },
        ],
      },
      {
        id: '24-08',
        dayName: 'Thứ Hai',
        dateLabel: '24/08',
        fullDate: 'Thứ Hai, 24 Tháng 8',
        temp: 23,
        tempMin: 21,
        tempMax: 26,
        condition: 'Mây Phủ & Gió Bấc',
        statusText: 'Gió mùa Đông Bắc nhẹ',
        description:
          'Đợt gió mùa đông bắc nhẹ đầu mùa tràn về làm giảm nhiệt độ và tăng độ ẩm dễ chịu.',
        studyTip: 'Khởi động tuần mới tràn đầy năng lượng với danh sách công việc rõ ràng.',
        icon: 'cloud',
        rainChance: 35,
        windSpeed: '16 km/h',
        humidity: '72%',
        gust: '22 km/h',
        uvIndex: '4 (Vừa)',
        airQuality: '28 (Tuyệt vời)',
        visibility: '9 km',
        sunrise: '05:42',
        sunset: '18:20',
        hourly: [
          { time: '06:00', temp: 21, icon: 'cloud', rainChance: 30 },
          { time: '09:00', temp: 23, icon: 'cloud', rainChance: 35 },
          { time: '12:00', temp: 26, icon: 'cloud', rainChance: 40 },
          { time: '15:00', temp: 25, icon: 'cloud-sun', rainChance: 30 },
          { time: '18:00', temp: 23, icon: 'cloud', rainChance: 25 },
          { time: '21:00', temp: 22, icon: 'cloud', rainChance: 20 },
        ],
      },
      {
        id: '25-08',
        dayName: 'Thứ Ba',
        dateLabel: '25/08',
        fullDate: 'Thứ Ba, 25 Tháng 8',
        temp: 22,
        tempMin: 20,
        tempMax: 25,
        condition: 'Mưa Rào Mùa Thu',
        statusText: 'Mưa rơi rải rác từng cơn',
        description:
          'Những cơn mưa rào thu mang lại âm thanh êm đềm, giải tỏa mọi căng thẳng sau ngày học.',
        studyTip: 'Bật đồng hồ Pomodoro kết hợp âm thanh mưa tự nhiên.',
        icon: 'rain',
        rainChance: 70,
        windSpeed: '14 km/h',
        humidity: '84%',
        gust: '20 km/h',
        uvIndex: '3 (Thấp)',
        airQuality: '20 (Tuyệt vời)',
        visibility: '8 km',
        sunrise: '05:42',
        sunset: '18:19',
        hourly: [
          { time: '06:00', temp: 20, icon: 'rain', rainChance: 65 },
          { time: '09:00', temp: 22, icon: 'rain', rainChance: 75 },
          { time: '12:00', temp: 25, icon: 'cloud', rainChance: 60 },
          { time: '15:00', temp: 24, icon: 'rain', rainChance: 70 },
          { time: '18:00', temp: 22, icon: 'cloud', rainChance: 50 },
          { time: '21:00', temp: 21, icon: 'cloud', rainChance: 30 },
        ],
      },
      {
        id: '26-08',
        dayName: 'Thứ Tư',
        dateLabel: '26/08',
        fullDate: 'Thứ Tư, 26 Tháng 8',
        temp: 25,
        tempMin: 22,
        tempMax: 28,
        condition: 'Nắng Nhẹ & Gió Êm',
        statusText: 'Thời tiết ôn hòa lý tưởng',
        description: 'Trời khô ráo, gió mát lành từ Hồ Tây thổi qua làm dịu không khí.',
        studyTip: 'Thời gian tốt nhất để học ngoại ngữ và đọc tài liệu chuyên sâu.',
        icon: 'cloud-sun',
        rainChance: 20,
        windSpeed: '10 km/h',
        humidity: '65%',
        gust: '15 km/h',
        uvIndex: '5 (Vừa)',
        airQuality: '32 (Rất tốt)',
        visibility: '12 km',
        sunrise: '05:43',
        sunset: '18:18',
        hourly: [
          { time: '06:00', temp: 22, icon: 'cloud-sun', rainChance: 15 },
          { time: '09:00', temp: 24, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 28, icon: 'sun', rainChance: 15 },
          { time: '15:00', temp: 27, icon: 'sun', rainChance: 20 },
          { time: '18:00', temp: 25, icon: 'cloud-sun', rainChance: 25 },
          { time: '21:00', temp: 23, icon: 'cloud', rainChance: 15 },
        ],
      },
      {
        id: '27-08',
        dayName: 'Thứ Năm',
        dateLabel: '27/08',
        fullDate: 'Thứ Năm, 27 Tháng 8',
        temp: 27,
        tempMin: 23,
        tempMax: 30,
        condition: 'Nắng Ráo & Gió Nam',
        statusText: 'Ấm áp, bầu trời trong xanh',
        description: 'Thời tiết ấm dần lên, nắng chan hòa trên từng góc phố cổ.',
        studyTip: 'Đặt mục tiêu hoàn thành 3 task lớn trước 4 giờ chiều.',
        icon: 'sun',
        rainChance: 15,
        windSpeed: '11 km/h',
        humidity: '58%',
        gust: '16 km/h',
        uvIndex: '7 (Cao)',
        airQuality: '40 (Tốt)',
        visibility: '13 km',
        sunrise: '05:43',
        sunset: '18:17',
        hourly: [
          { time: '06:00', temp: 23, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 30, icon: 'sun', rainChance: 15 },
          { time: '15:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '18:00', temp: 27, icon: 'cloud-sun', rainChance: 20 },
          { time: '21:00', temp: 25, icon: 'cloud', rainChance: 10 },
        ],
      },
      {
        id: '28-08',
        dayName: 'Thứ Sáu',
        dateLabel: '28/08',
        fullDate: 'Thứ Sáu, 28 Tháng 8',
        temp: 24,
        tempMin: 22,
        tempMax: 27,
        condition: 'Mây Phủ & Gió Mát',
        statusText: 'Chiều cuối tuần dễ chịu',
        description: 'Mây bồng bềnh phủ mát, chuẩn bị chào đón những ngày nghỉ cuối tuần thảnh thơi.',
        studyTip: 'Dành 30 phút cuối ngày để kiểm tra lại tiến độ tuần này.',
        icon: 'cloud-sun',
        rainChance: 30,
        windSpeed: '13 km/h',
        humidity: '66%',
        gust: '18 km/h',
        uvIndex: '5 (Vừa)',
        airQuality: '35 (Tốt)',
        visibility: '11 km',
        sunrise: '05:43',
        sunset: '18:16',
        hourly: [
          { time: '06:00', temp: 22, icon: 'cloud', rainChance: 20 },
          { time: '09:00', temp: 24, icon: 'cloud-sun', rainChance: 25 },
          { time: '12:00', temp: 27, icon: 'sun', rainChance: 30 },
          { time: '15:00', temp: 26, icon: 'cloud', rainChance: 35 },
          { time: '18:00', temp: 24, icon: 'cloud-sun', rainChance: 30 },
          { time: '21:00', temp: 23, icon: 'cloud', rainChance: 20 },
        ],
      },
    ],
  },
  {
    id: 'saigon',
    name: 'TP. Hồ Chí Minh',
    country: 'Việt Nam',
    region: 'Việt Nam / Miền Nam',
    days: [
      {
        id: '22-08',
        dayName: 'Hôm nay',
        dateLabel: '22/08',
        fullDate: 'Thứ Bảy, 22 Tháng 8',
        temp: 31,
        tempMin: 25,
        tempMax: 33,
        condition: 'Nắng Ấm & Mưa Rào Chiều',
        statusText: 'Nắng ráo ban ngày, mưa lofi chiều tà',
        description:
          'Nắng đẹp rạng rỡ từ sáng đến đầu giờ chiều. Khoảng 16:30 có cơn mưa rào ngắn làm dịu mát toàn thành phố.',
        studyTip: 'Học tập hăng say buổi sáng, thưởng thức tách cà phê ngắm mưa chiều.',
        icon: 'sun',
        rainChance: 65,
        windSpeed: '9 km/h',
        humidity: '75%',
        gust: '14 km/h',
        uvIndex: '9 (Rất cao)',
        airQuality: '42 (Tốt)',
        visibility: '10 km',
        sunrise: '05:46',
        sunset: '18:05',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '12:00', temp: 33, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 32, icon: 'cloud-sun', rainChance: 45 },
          { time: '18:00', temp: 28, icon: 'rain', rainChance: 75 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 30 },
        ],
      },
      {
        id: '23-08',
        dayName: 'Ngày mai',
        dateLabel: '23/08',
        fullDate: 'Chủ Nhật, 23 Tháng 8',
        temp: 32,
        tempMin: 26,
        tempMax: 34,
        condition: 'Nắng Đẹp Cuối Tuần',
        statusText: 'Trời quang đãng, gió mát nhẹ',
        description:
          'Bầu trời trong xanh tràn ngập ánh nắng, không khí sôi động thích hợp cho những buổi học nhóm hoặc workshop.',
        studyTip: 'Uống đủ nước và bổ sung năng lượng trong suốt các phiên tập trung.',
        icon: 'sun',
        rainChance: 30,
        windSpeed: '10 km/h',
        humidity: '70%',
        gust: '15 km/h',
        uvIndex: '10 (Rất cao)',
        airQuality: '38 (Tốt)',
        visibility: '12 km',
        sunrise: '05:46',
        sunset: '18:04',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 30, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 34, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 33, icon: 'sun', rainChance: 30 },
          { time: '18:00', temp: 29, icon: 'cloud-sun', rainChance: 35 },
          { time: '21:00', temp: 28, icon: 'cloud', rainChance: 20 },
        ],
      },
      {
        id: '24-08',
        dayName: 'Thứ Hai',
        dateLabel: '24/08',
        fullDate: 'Thứ Hai, 24 Tháng 8',
        temp: 29,
        tempMin: 25,
        tempMax: 31,
        condition: 'Mưa Rào Bất Chợt',
        statusText: 'Trời dịu mát cả ngày',
        description: 'Mây che phủ phần lớn thời gian, mưa rào ngắt quãng giúp nhiệt độ duy trì ở mức mát mẻ.',
        studyTip: 'Âm thanh mưa nhiệt đới giúp tập trung cực tốt vào các bài nghiên cứu.',
        icon: 'rain',
        rainChance: 80,
        windSpeed: '12 km/h',
        humidity: '82%',
        gust: '20 km/h',
        uvIndex: '5 (Vừa)',
        airQuality: '25 (Rất tốt)',
        visibility: '8 km',
        sunrise: '05:46',
        sunset: '18:04',
        hourly: [
          { time: '06:00', temp: 25, icon: 'cloud', rainChance: 40 },
          { time: '09:00', temp: 27, icon: 'rain', rainChance: 75 },
          { time: '12:00', temp: 31, icon: 'rain', rainChance: 80 },
          { time: '15:00', temp: 30, icon: 'cloud', rainChance: 60 },
          { time: '18:00', temp: 27, icon: 'rain', rainChance: 70 },
          { time: '21:00', temp: 26, icon: 'cloud', rainChance: 35 },
        ],
      },
      {
        id: '25-08',
        dayName: 'Thứ Ba',
        dateLabel: '25/08',
        fullDate: 'Thứ Ba, 25 Tháng 8',
        temp: 30,
        tempMin: 25,
        tempMax: 32,
        condition: 'Nắng Gián Đoạn & Gió Nhẹ',
        statusText: 'Nắng xen lẫn mây mát mẻ',
        description: 'Thời tiết điều hòa thuận lợi cho cả công việc văn phòng lẫn học tập tự do.',
        studyTip: 'Duy trì nhịp độ làm việc ổn định qua từng khung giờ cố định.',
        icon: 'cloud-sun',
        rainChance: 40,
        windSpeed: '11 km/h',
        humidity: '74%',
        gust: '16 km/h',
        uvIndex: '8 (Rất cao)',
        airQuality: '33 (Rất tốt)',
        visibility: '11 km',
        sunrise: '05:46',
        sunset: '18:03',
        hourly: [
          { time: '06:00', temp: 25, icon: 'cloud-sun', rainChance: 20 },
          { time: '09:00', temp: 28, icon: 'sun', rainChance: 25 },
          { time: '12:00', temp: 32, icon: 'cloud-sun', rainChance: 40 },
          { time: '15:00', temp: 31, icon: 'cloud-sun', rainChance: 45 },
          { time: '18:00', temp: 28, icon: 'rain', rainChance: 50 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 25 },
        ],
      },
      {
        id: '26-08',
        dayName: 'Thứ Tư',
        dateLabel: '26/08',
        fullDate: 'Thứ Tư, 26 Tháng 8',
        temp: 31,
        tempMin: 26,
        tempMax: 33,
        condition: 'Nắng Ấm Năng Động',
        statusText: 'Nắng ráo, gió nhẹ từ sông Sài Gòn',
        description: 'Trời quang mây, độ ẩm dễ chịu, tầm nhìn xa khoáng đạt trên 12km.',
        studyTip: 'Thích hợp cho các buổi brainstorm và tư duy sáng tạo ý tưởng mới.',
        icon: 'sun',
        rainChance: 25,
        windSpeed: '10 km/h',
        humidity: '68%',
        gust: '14 km/h',
        uvIndex: '9 (Rất cao)',
        airQuality: '36 (Tốt)',
        visibility: '12 km',
        sunrise: '05:47',
        sunset: '18:03',
        hourly: [
          { time: '06:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '12:00', temp: 33, icon: 'sun', rainChance: 25 },
          { time: '15:00', temp: 32, icon: 'sun', rainChance: 30 },
          { time: '18:00', temp: 29, icon: 'cloud-sun', rainChance: 25 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 15 },
        ],
      },
      {
        id: '27-08',
        dayName: 'Thứ Năm',
        dateLabel: '27/08',
        fullDate: 'Thứ Năm, 27 Tháng 8',
        temp: 30,
        tempMin: 25,
        tempMax: 32,
        condition: 'Mưa Rào Hoàng Hôn',
        statusText: 'Mưa mát lành vào lúc hoàng hôn',
        description: 'Ban ngày nắng ấm, đến 17:00 mây giông nhẹ kéo qua mang cơn mưa rào lãng mạn.',
        studyTip: 'Thư giãn 15 phút nghe mưa rơi trước khi tiếp tục phiên học tối.',
        icon: 'rain',
        rainChance: 70,
        windSpeed: '13 km/h',
        humidity: '79%',
        gust: '19 km/h',
        uvIndex: '7 (Cao)',
        airQuality: '28 (Tuyệt vời)',
        visibility: '9 km',
        sunrise: '05:47',
        sunset: '18:02',
        hourly: [
          { time: '06:00', temp: 25, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 29, icon: 'cloud-sun', rainChance: 20 },
          { time: '12:00', temp: 32, icon: 'sun', rainChance: 35 },
          { time: '15:00', temp: 31, icon: 'cloud', rainChance: 55 },
          { time: '18:00', temp: 27, icon: 'rain', rainChance: 80 },
          { time: '21:00', temp: 26, icon: 'cloud', rainChance: 40 },
        ],
      },
      {
        id: '28-08',
        dayName: 'Thứ Sáu',
        dateLabel: '28/08',
        fullDate: 'Thứ Sáu, 28 Tháng 8',
        temp: 31,
        tempMin: 25,
        tempMax: 33,
        condition: 'Nắng Ráo & Gió Nhẹ',
        statusText: 'Thời tiết thuận lợi khép lại tuần làm việc',
        description: 'Bầu không khí trong trẻo, gió nam mơn man dễ chịu tạo cảm giác thoải mái.',
        studyTip: 'Kiểm tra lại toàn bộ kiến thức đã tích lũy trong 7 ngày qua.',
        icon: 'sun',
        rainChance: 20,
        windSpeed: '10 km/h',
        humidity: '67%',
        gust: '15 km/h',
        uvIndex: '9 (Rất cao)',
        airQuality: '32 (Rất tốt)',
        visibility: '12 km',
        sunrise: '05:47',
        sunset: '18:01',
        hourly: [
          { time: '06:00', temp: 25, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 29, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 33, icon: 'sun', rainChance: 20 },
          { time: '15:00', temp: 32, icon: 'sun', rainChance: 25 },
          { time: '18:00', temp: 29, icon: 'cloud-sun', rainChance: 20 },
          { time: '21:00', temp: 27, icon: 'cloud', rainChance: 10 },
        ],
      },
    ],
  },
  {
    id: 'danang',
    name: 'Đà Nẵng',
    country: 'Việt Nam',
    region: 'Việt Nam / Miền Trung',
    days: [
      {
        id: '22-08',
        dayName: 'Hôm nay',
        dateLabel: '22/08',
        fullDate: 'Thứ Bảy, 22 Tháng 8',
        temp: 26,
        tempMin: 24,
        tempMax: 29,
        condition: 'Gió Biển Mát Mẻ & Nắng Nhẹ',
        statusText: 'Bầu trời trong xanh khoáng đạt',
        description:
          'Không khí biển trong lành, tầm nhìn xa trên 12km. Rất thích hợp để thư giãn đầu óc sau những giờ ôn luyện căng thẳng.',
        studyTip: 'Gió biển trong lành giúp tái tạo năng lượng tập trung nhanh chóng.',
        icon: 'sun',
        rainChance: 15,
        windSpeed: '15 km/h',
        humidity: '62%',
        gust: '22 km/h',
        uvIndex: '7 (Cao)',
        airQuality: '22 (Tuyệt vời)',
        visibility: '15 km',
        sunrise: '05:39',
        sunset: '18:14',
        hourly: [
          { time: '06:00', temp: 24, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '15:00', temp: 28, icon: 'cloud-sun', rainChance: 20 },
          { time: '18:00', temp: 26, icon: 'cloud-sun', rainChance: 15 },
          { time: '21:00', temp: 25, icon: 'cloud', rainChance: 10 },
        ],
      },
      {
        id: '23-08',
        dayName: 'Ngày mai',
        dateLabel: '23/08',
        fullDate: 'Chủ Nhật, 23 Tháng 8',
        temp: 27,
        tempMin: 24,
        tempMax: 30,
        condition: 'Nắng Trong & Gió Lộng',
        statusText: 'Nắng ấm chan hòa ven bờ biển',
        description: 'Biển êm sóng vỗ, gió đông nam thổi đều mang hơi thở đại dương tươi mới.',
        studyTip: 'Một buổi sáng đọc sách hiệu quả trước khi thư giãn buổi tối.',
        icon: 'sun',
        rainChance: 10,
        windSpeed: '16 km/h',
        humidity: '60%',
        gust: '24 km/h',
        uvIndex: '8 (Rất cao)',
        airQuality: '20 (Tuyệt vời)',
        visibility: '16 km',
        sunrise: '05:39',
        sunset: '18:13',
        hourly: [
          { time: '06:00', temp: 24, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 27, icon: 'sun', rainChance: 5 },
          { time: '12:00', temp: 30, icon: 'sun', rainChance: 10 },
          { time: '15:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '18:00', temp: 27, icon: 'cloud-sun', rainChance: 10 },
          { time: '21:00', temp: 25, icon: 'cloud', rainChance: 5 },
        ],
      },
      {
        id: '24-08',
        dayName: 'Thứ Hai',
        dateLabel: '24/08',
        fullDate: 'Thứ Hai, 24 Tháng 8',
        temp: 26,
        tempMin: 23,
        tempMax: 28,
        condition: 'Mây Phủ & Gió Dịu',
        statusText: 'Trời râm mát dịu êm',
        description: 'Mây mỏng bao phủ làm giảm bớt độ gay gắt của nắng, không khí cực kỳ mát mẻ.',
        studyTip: 'Thời tiết dịu dàng giúp duy trì năng lượng bền bỉ suốt cả ngày.',
        icon: 'cloud-sun',
        rainChance: 25,
        windSpeed: '14 km/h',
        humidity: '68%',
        gust: '20 km/h',
        uvIndex: '5 (Vừa)',
        airQuality: '24 (Tuyệt vời)',
        visibility: '13 km',
        sunrise: '05:39',
        sunset: '18:12',
        hourly: [
          { time: '06:00', temp: 23, icon: 'cloud', rainChance: 20 },
          { time: '09:00', temp: 25, icon: 'cloud-sun', rainChance: 25 },
          { time: '12:00', temp: 28, icon: 'cloud-sun', rainChance: 30 },
          { time: '15:00', temp: 27, icon: 'cloud', rainChance: 35 },
          { time: '18:00', temp: 25, icon: 'cloud-sun', rainChance: 25 },
          { time: '21:00', temp: 24, icon: 'cloud', rainChance: 15 },
        ],
      },
      {
        id: '25-08',
        dayName: 'Thứ Ba',
        dateLabel: '25/08',
        fullDate: 'Thứ Ba, 25 Tháng 8',
        temp: 25,
        tempMin: 22,
        tempMax: 27,
        condition: 'Mưa Rào Rải Rác',
        statusText: 'Mưa rào nhẹ từng đợt',
        description: 'Những cơn mưa rào ngắn làm tươi mới cây cối bên dòng sông Hàn thơ mộng.',
        studyTip: 'Luyện tập các bài flashcard với không gian mưa êm dịu.',
        icon: 'rain',
        rainChance: 60,
        windSpeed: '17 km/h',
        humidity: '78%',
        gust: '25 km/h',
        uvIndex: '4 (Vừa)',
        airQuality: '18 (Tuyệt vời)',
        visibility: '10 km',
        sunrise: '05:40',
        sunset: '18:11',
        hourly: [
          { time: '06:00', temp: 22, icon: 'rain', rainChance: 50 },
          { time: '09:00', temp: 24, icon: 'rain', rainChance: 65 },
          { time: '12:00', temp: 27, icon: 'cloud', rainChance: 55 },
          { time: '15:00', temp: 26, icon: 'rain', rainChance: 60 },
          { time: '18:00', temp: 24, icon: 'cloud', rainChance: 40 },
          { time: '21:00', temp: 23, icon: 'cloud', rainChance: 25 },
        ],
      },
      {
        id: '26-08',
        dayName: 'Thứ Tư',
        dateLabel: '26/08',
        fullDate: 'Thứ Tư, 26 Tháng 8',
        temp: 26,
        tempMin: 23,
        tempMax: 29,
        condition: 'Nắng Đẹp & Trời Trong',
        statusText: 'Trời quang đãng, biển xanh',
        description: 'Trời tạnh ráo hoàn toàn sau mưa, không khí trong trẻo và thanh khiết.',
        studyTip: 'Thích hợp để bắt đầu những bài học đòi hỏi tư duy logic cao.',
        icon: 'sun',
        rainChance: 15,
        windSpeed: '13 km/h',
        humidity: '63%',
        gust: '19 km/h',
        uvIndex: '7 (Cao)',
        airQuality: '19 (Tuyệt vời)',
        visibility: '14 km',
        sunrise: '05:40',
        sunset: '18:10',
        hourly: [
          { time: '06:00', temp: 23, icon: 'sun', rainChance: 10 },
          { time: '09:00', temp: 26, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 29, icon: 'sun', rainChance: 15 },
          { time: '15:00', temp: 28, icon: 'sun', rainChance: 20 },
          { time: '18:00', temp: 26, icon: 'cloud-sun', rainChance: 15 },
          { time: '21:00', temp: 24, icon: 'cloud', rainChance: 10 },
        ],
      },
      {
        id: '27-08',
        dayName: 'Thứ Năm',
        dateLabel: '27/08',
        fullDate: 'Thứ Năm, 27 Tháng 8',
        temp: 28,
        tempMin: 24,
        tempMax: 31,
        condition: 'Nắng Ấm Rực Rỡ',
        statusText: 'Nắng đẹp ngập tràn thành phố',
        description: 'Thời tiết ấm áp, nắng vàng phản chiếu rực rỡ trên mặt biển Mỹ Khê.',
        studyTip: 'Năng lượng tràn trề để hoàn tất các deadline quan trọng.',
        icon: 'sun',
        rainChance: 10,
        windSpeed: '12 km/h',
        humidity: '59%',
        gust: '18 km/h',
        uvIndex: '8 (Rất cao)',
        airQuality: '25 (Tuyệt vời)',
        visibility: '15 km',
        sunrise: '05:40',
        sunset: '18:09',
        hourly: [
          { time: '06:00', temp: 24, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 28, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 31, icon: 'sun', rainChance: 15 },
          { time: '15:00', temp: 30, icon: 'sun', rainChance: 10 },
          { time: '18:00', temp: 27, icon: 'cloud-sun', rainChance: 15 },
          { time: '21:00', temp: 25, icon: 'cloud', rainChance: 5 },
        ],
      },
      {
        id: '28-08',
        dayName: 'Thứ Sáu',
        dateLabel: '28/08',
        fullDate: 'Thứ Sáu, 28 Tháng 8',
        temp: 27,
        tempMin: 23,
        tempMax: 30,
        condition: 'Gió Biển & Nắng Nhẹ',
        statusText: 'Một ngày cuối tuần thư thái hoàn hảo',
        description: 'Gió biển thổi nhẹ nhàng tạo cảm giác sảng khoái, không khí trong lành tuyệt đối.',
        studyTip: 'Thư giãn và tự thưởng cho bản thân một tuần làm việc hiệu quả.',
        icon: 'sun',
        rainChance: 15,
        windSpeed: '14 km/h',
        humidity: '61%',
        gust: '20 km/h',
        uvIndex: '7 (Cao)',
        airQuality: '21 (Tuyệt vời)',
        visibility: '16 km',
        sunrise: '05:41',
        sunset: '18:08',
        hourly: [
          { time: '06:00', temp: 23, icon: 'sun', rainChance: 5 },
          { time: '09:00', temp: 27, icon: 'sun', rainChance: 10 },
          { time: '12:00', temp: 30, icon: 'sun', rainChance: 15 },
          { time: '15:00', temp: 29, icon: 'cloud-sun', rainChance: 20 },
          { time: '18:00', temp: 26, icon: 'cloud-sun', rainChance: 15 },
          { time: '21:00', temp: 24, icon: 'cloud', rainChance: 10 },
        ],
      },
    ],
  },
];

export interface WeatherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStudyNook?: () => void;
}

type ForecastViewMode = 'today' | 'tomorrow' | 'week';

// Helper to dynamically calculate real calendar dates starting from today
const getForecastDate = (offsetDays: number) => {
  const target = new Date();
  target.setDate(target.getDate() + offsetDays);

  const dayOfMonth = String(target.getDate()).padStart(2, '0');
  const month = String(target.getMonth() + 1).padStart(2, '0');
  const dateLabel = `${dayOfMonth}/${month}`;

  const dayOfWeekNames = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy',
  ];
  const fullDayName = dayOfWeekNames[target.getDay()];

  let dayName = fullDayName;
  if (offsetDays === 0) dayName = 'Hôm nay';
  else if (offsetDays === 1) dayName = 'Ngày mai';

  const fullDate = `${fullDayName}, ${target.getDate()} Tháng ${target.getMonth() + 1}`;

  return {
    id: `forecast-day-${offsetDays}`,
    dayName,
    dateLabel,
    fullDate,
  };
};

export const WeatherModal: React.FC<WeatherModalProps> = ({
  isOpen,
  onClose,
  onOpenStudyNook,
}) => {
  const [selectedCityId, setSelectedCityId] = useState<string>('saigon');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ForecastViewMode>('today');
  const [isRainSoundActive, setIsRainSoundActive] = useState<boolean>(false);
  const [hoveredHourlyIdx, setHoveredHourlyIdx] = useState<number | null>(null);

  if (!isOpen) return null;

  // Enhance CITIES_DATA with real-time dates dynamically
  const dynamicCitiesData: WeatherCity[] = CITIES_DATA.map((city) => ({
    ...city,
    days: city.days.map((day, idx) => {
      const dateInfo = getForecastDate(idx);
      return {
        ...day,
        id: dateInfo.id,
        dayName: dateInfo.dayName,
        dateLabel: dateInfo.dateLabel,
        fullDate: dateInfo.fullDate,
      };
    }),
  }));

  const currentCity =
    dynamicCitiesData.find((c) => c.id === selectedCityId) || dynamicCitiesData[0];

  const currentDayForecast =
    currentCity.days[selectedDayIndex] || currentCity.days[0];

  const todayInfo = getForecastDate(0);
  const tomorrowInfo = getForecastDate(1);
  const endOfWeekInfo = getForecastDate(6);

  const filteredCities = dynamicCitiesData.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleRainAudio = () => {
    setIsRainSoundActive(!isRainSoundActive);
  };

  const handleSelectViewMode = (mode: ForecastViewMode) => {
    setViewMode(mode);
    if (mode === 'today') {
      setSelectedDayIndex(0);
    } else if (mode === 'tomorrow') {
      setSelectedDayIndex(1);
    }
  };

  const handleSelectDay = (idx: number) => {
    setSelectedDayIndex(idx);
    if (idx === 0) setViewMode('today');
    else if (idx === 1) setViewMode('tomorrow');
    else setViewMode('week');
  };

  const renderWeatherIcon = (
    type: 'cloud' | 'rain' | 'sun' | 'cloud-sun' | 'storm',
    className = 'w-6 h-6'
  ) => {
    switch (type) {
      case 'storm':
        return <CloudRain className={`${className} text-cyan-300 animate-pulse`} />;
      case 'rain':
        return <CloudRain className={`${className} text-cyan-400`} />;
      case 'sun':
        return <Sun className={`${className} text-amber-400 animate-spin-slow`} />;
      case 'cloud-sun':
        return (
          <div className="relative inline-flex items-center justify-center">
            <Cloud className={`${className} text-neutral-300`} />
            <Sun className="w-3.5 h-3.5 text-amber-400 absolute -top-1 -right-1" />
          </div>
        );
      case 'cloud':
      default:
        return <Cloud className={`${className} text-cyan-200`} />;
    }
  };

  // Calculate coordinates for spline paths dynamically based on data
  // Mode: if 'week', use 7 days temps; if 'today' or 'tomorrow', use hourly temps
  const splineData =
    viewMode === 'week'
      ? currentCity.days.map((d) => d.temp)
      : currentDayForecast.hourly.map((h) => h.temp);

  const minTemp = Math.min(...splineData);
  const maxTemp = Math.max(...splineData);
  const tempRange = Math.max(maxTemp - minTemp, 4);

  // Generate SVG path for spline
  const svgWidth = 835;
  const svgHeight = 180;
  const paddingX = 40;
  const paddingTop = 30;
  const paddingBottom = 40;
  const usableHeight = svgHeight - paddingTop - paddingBottom;
  const stepX = (svgWidth - paddingX * 2) / (splineData.length - 1);

  const points = splineData.map((val, i) => {
    const x = paddingX + i * stepX;
    const norm = (val - minTemp) / tempRange;
    const y = svgHeight - paddingBottom - norm * usableHeight;
    return { x, y, val };
  });

  // Build smooth bezier curve
  let pathD = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    pathD += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
  }

  const fillAreaD = `${pathD} L${points[points.length - 1].x},${svgHeight} L${points[0].x},${svgHeight} Z`;

  return (
    <div
      id="weather-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-rise"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="weather-modal-container"
        className="relative w-full max-w-6xl h-[94vh] max-h-[820px] rounded-3xl overflow-hidden border border-white/20 text-white shadow-2xl flex flex-col bg-[#04121b]"
      >
        {/* Background Storm Backdrop Image & Gradients */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none opacity-35 transition-all duration-700"
          style={{
            backgroundImage:
              currentDayForecast.icon === 'sun'
                ? 'radial-gradient(circle at 50% 30%, rgba(20, 50, 70, 0.9), rgba(4, 18, 27, 0.98)), url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop")'
                : 'radial-gradient(circle at 50% 30%, rgba(14, 42, 71, 0.9), rgba(4, 18, 27, 0.98)), url("https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1600&auto=format&fit=crop")',
          }}
        />

        {/* Ambient Glows */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none" />

        {/* Top Header Bar */}
        <header className="relative z-20 flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-white/10 shrink-0 bg-white/[0.03] backdrop-blur-md">
          {/* App title and date indicator */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              {renderWeatherIcon(currentDayForecast.icon, 'w-5 h-5')}
            </div>
            <div>
              <div className="text-[11px] text-neutral-400 flex items-center gap-1.5 font-mono">
                <Calendar className="w-3 h-3 text-cyan-400" />
                <span>{currentDayForecast.fullDate}</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight flex items-center gap-2">
                <span>Dự Báo Khí Tượng Học Tập</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 font-mono">
                  {currentCity.name}
                </span>
              </h3>
            </div>
          </div>

          {/* Time View Filter Tabs (Hôm nay, Ngày mai, Tuần này) */}
          <div className="hidden md:flex items-center gap-1 p-1 bg-black/40 border border-white/10 rounded-full">
            <button
              type="button"
              onClick={() => handleSelectViewMode('today')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'today' && selectedDayIndex === 0
                  ? 'bg-cyan-400 text-neutral-950 shadow-md'
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Hôm Nay</span>
              <span className="text-[10px] opacity-85 font-mono font-normal">
                ({todayInfo.dateLabel})
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectViewMode('tomorrow')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'tomorrow' || selectedDayIndex === 1
                  ? 'bg-cyan-400 text-neutral-950 shadow-md'
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Ngày Mai</span>
              <span className="text-[10px] opacity-85 font-mono font-normal">
                ({tomorrowInfo.dateLabel})
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectViewMode('week')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'week' && selectedDayIndex > 1
                  ? 'bg-cyan-400 text-neutral-950 shadow-md'
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Tuần Này (7 Ngày)</span>
            </button>
          </div>

          {/* Tools & Actions */}
          <div className="flex items-center gap-2.5">
            {/* Quick Rain Ambient sound button */}
            <button
              type="button"
              onClick={toggleRainAudio}
              className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer border ${
                isRainSoundActive
                  ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 shadow-sm'
                  : 'bg-white/5 border-white/15 text-neutral-300 hover:text-white hover:bg-white/10'
              }`}
              title="Bật âm thanh mưa nền thư giãn cho Deep Work"
            >
              {isRainSoundActive ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span className="hidden sm:inline">Mưa Lofi: Bật</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="hidden sm:inline">Mưa Lofi</span>
                </>
              )}
            </button>

            {/* Switch city search popover */}
            <div className="relative hidden lg:block min-w-[150px]">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm địa điểm..."
                className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Đóng bảng thời tiết"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Mobile View Filter Tabs */}
        <div className="flex md:hidden items-center justify-around px-4 py-2 border-b border-white/10 bg-black/40">
          <button
            type="button"
            onClick={() => handleSelectViewMode('today')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              viewMode === 'today' && selectedDayIndex === 0
                ? 'bg-cyan-400 text-neutral-950 font-bold'
                : 'text-neutral-400'
            }`}
          >
            Hôm nay ({todayInfo.dateLabel})
          </button>
          <button
            type="button"
            onClick={() => handleSelectViewMode('tomorrow')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              viewMode === 'tomorrow' || selectedDayIndex === 1
                ? 'bg-cyan-400 text-neutral-950 font-bold'
                : 'text-neutral-400'
            }`}
          >
            Ngày mai ({tomorrowInfo.dateLabel})
          </button>
          <button
            type="button"
            onClick={() => handleSelectViewMode('week')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              viewMode === 'week' && selectedDayIndex > 1
                ? 'bg-cyan-400 text-neutral-950 font-bold'
                : 'text-neutral-400'
            }`}
          >
            Tuần này (7 Ngày)
          </button>
        </div>

        {/* Main Content Layout: Hero & Spline Chart + Right Rail */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* LEFT/MIDDLE 8-COLS: HERO WEATHER & TEMPERATURE TIMELINE/SPLINE CHART */}
          <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-between space-y-5">
            {/* Top Section: City Chips + Big Headline */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* Active Day & Status Tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-xs font-semibold text-cyan-300 shadow-sm backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>
                    Dự báo cho {currentDayForecast.dayName} ({currentDayForecast.dateLabel})
                  </span>
                </div>

                {/* Rain probability pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-neutral-200 font-mono">
                  <Droplets className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Xác suất mưa: {currentDayForecast.rainChance}%</span>
                </div>
              </div>

              {/* City Headline */}
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                  <span className="text-cyan-200">{currentCity.name}</span>
                  <span className="block font-normal text-white/90 text-xl sm:text-2xl mt-1">
                    {currentDayForecast.condition}
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mt-2 max-w-2xl">
                  {currentDayForecast.description}
                </p>
              </div>

              {/* Study Tip Box */}
              <div className="p-3 rounded-2xl bg-white/[0.04] border border-cyan-400/25 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-400/20 text-cyan-300 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-xs text-neutral-200">
                  <span className="font-semibold text-cyan-300">Gợi ý ôn tập: </span>
                  {currentDayForecast.studyTip}
                </div>
              </div>
            </div>

            {/* City Selector Pills */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                Chọn Thành Phố:
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {filteredCities.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedCityId(city.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedCityId === city.id
                        ? 'bg-cyan-400 text-neutral-950 shadow-md shadow-cyan-400/25'
                        : 'bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/10'
                    }`}
                  >
                    <MapPin className="w-3 h-3" />
                    <span>{city.name}</span>
                    <span className="text-[10px] opacity-80 font-mono">
                      ({city.days[0].temp}°)
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 7-DAY EXTENDED CALENDAR SELECTOR */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-300 px-1">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Dự Báo Tuần Này (Từ {todayInfo.dateLabel} đến {endOfWeekInfo.dateLabel})</span>
                </span>
                <span className="text-[11px] text-cyan-300 font-mono">
                  {currentDayForecast.dayName} đang chọn
                </span>
              </div>

              {/* 7 Days Grid Cards */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {currentCity.days.map((dayItem, idx) => {
                  const isSelected = selectedDayIndex === idx;
                  const isToday = idx === 0;
                  const isTomorrow = idx === 1;

                  return (
                    <div
                      key={dayItem.id}
                      onClick={() => handleSelectDay(idx)}
                      className={`p-2 sm:p-2.5 rounded-2xl transition-all cursor-pointer flex flex-col items-center justify-between text-center gap-1 border ${
                        isSelected
                          ? 'bg-cyan-500/25 border-cyan-400/70 text-white shadow-lg scale-[1.02]'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-neutral-300'
                      }`}
                    >
                      {/* Day Name & Date */}
                      <div className="space-y-0.5">
                        <div
                          className={`text-[10px] sm:text-[11px] font-bold ${
                            isToday
                              ? 'text-cyan-300'
                              : isTomorrow
                              ? 'text-amber-300'
                              : 'text-neutral-400'
                          }`}
                        >
                          {isToday
                            ? 'Hôm nay'
                            : isTomorrow
                            ? 'Ngày mai'
                            : dayItem.dayName.replace('Thứ ', 'T')}
                        </div>
                        <div className="text-[10px] font-mono opacity-80">
                          {dayItem.dateLabel}
                        </div>
                      </div>

                      {/* Weather Icon */}
                      <div className="my-1">
                        {renderWeatherIcon(dayItem.icon, 'w-5 h-5 sm:w-6 sm:h-6')}
                      </div>

                      {/* Temperatures */}
                      <div className="space-y-0.5">
                        <div className="text-sm sm:text-base font-bold font-mono">
                          {dayItem.temp}°
                        </div>
                        <div className="text-[9px] text-neutral-400 font-mono">
                          {dayItem.tempMin}°/{dayItem.tempMax}°
                        </div>
                      </div>

                      {/* Rain Probability indicator */}
                      <div className="text-[9px] font-mono text-cyan-300 flex items-center gap-0.5">
                        <Droplets className="w-2.5 h-2.5" />
                        <span>{dayItem.rainChance}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DYNAMIC SPLINE TEMPERATURE GRAPH (HOURLY FOR TODAY/TOMORROW OR 7-DAY) */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-300 px-1">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                  <span>
                    {viewMode === 'week'
                      ? 'Biểu Đồ Xu Hướng Nhiệt Độ 7 Ngày Kế Tiếp'
                      : `Diễn Biến Nhiệt Độ Theo Giờ (${currentDayForecast.dayName} - ${currentDayForecast.dateLabel})`}
                  </span>
                </span>
                <span className="text-[10px] font-mono text-neutral-400">
                  Thấp nhất: {minTemp}°C • Cao nhất: {maxTemp}°C
                </span>
              </div>

              {/* The Smooth Spline Wave Graph Container */}
              <div className="h-32 sm:h-36 w-full relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/10 p-2">
                <svg
                  className="w-full h-full"
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="wg-weather-dynamic" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
                      <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="#818cf8" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
                    </linearGradient>
                    <linearGradient id="wf-weather-dynamic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {/* Filled Wave Area */}
                  <path d={fillAreaD} fill="url(#wf-weather-dynamic)" />

                  {/* Spline Path */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="url(#wg-weather-dynamic)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Data Point Circles and Labels */}
                  {points.map((pt, i) => (
                    <g key={i}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4"
                        fill="#38bdf8"
                        stroke="#04121b"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {pt.val}°
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Timeline labels beneath spline */}
              <div
                className={`grid text-center gap-1 mt-1 text-[11px] font-mono text-neutral-400 ${
                  viewMode === 'week' ? 'grid-cols-7' : 'grid-cols-6'
                }`}
              >
                {viewMode === 'week'
                  ? currentCity.days.map((item, idx) => (
                      <div
                        key={item.id}
                        onClick={() => handleSelectDay(idx)}
                        className={`py-0.5 rounded cursor-pointer transition-colors ${
                          selectedDayIndex === idx
                            ? 'text-cyan-300 font-bold'
                            : 'hover:text-white'
                        }`}
                      >
                        {item.dateLabel}
                      </div>
                    ))
                  : currentDayForecast.hourly.map((h, idx) => (
                      <div key={h.time} className="py-0.5">
                        {h.time}
                      </div>
                    ))}
              </div>
            </div>
          </div>

          {/* RIGHT 4-COLS: RAIL METRIC CARDS & DETAILED ENVIRONMENTAL STATS */}
          <div className="lg:col-span-4 p-5 sm:p-6 border-t lg:border-t-0 lg:border-l border-white/10 bg-white/[0.02] flex flex-col justify-between space-y-4">
            {/* Card A: Big Current Temp Box for the selected day */}
            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-white/15 to-white/5 border border-white/20 shadow-2xl backdrop-blur-xl space-y-4">
              <div className="flex items-center justify-between text-xs font-medium text-neutral-300">
                <span className="flex items-center gap-1.5 text-cyan-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {currentCity.name}, {currentCity.country}
                  </span>
                </span>
                <span className="text-[10px] bg-cyan-400/20 text-cyan-200 border border-cyan-400/30 px-2 py-0.5 rounded-full font-mono">
                  {currentDayForecast.dayName} ({currentDayForecast.dateLabel})
                </span>
              </div>

              {/* Big Temp Value & Condition */}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl sm:text-7xl font-bold tracking-tighter text-white font-mono">
                    {currentDayForecast.temp}
                  </span>
                  <span className="text-2xl text-cyan-300 font-light font-mono">°C</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white">
                    {currentDayForecast.statusText}
                  </div>
                  <div className="text-xs text-neutral-400 font-mono mt-0.5">
                    Thấp: {currentDayForecast.tempMin}° / Cao: {currentDayForecast.tempMax}°
                  </div>
                </div>
              </div>

              {/* 3 Metrics: Wind, Rain %, Gust */}
              <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-black/35 border border-white/10 text-xs">
                <div className="flex flex-col items-center text-center gap-1">
                  <Wind className="w-4 h-4 text-cyan-300" />
                  <span className="font-mono font-semibold text-white">
                    {currentDayForecast.windSpeed}
                  </span>
                  <span className="text-[10px] text-neutral-400">Gió</span>
                </div>

                <div className="flex flex-col items-center text-center gap-1 border-x border-white/10">
                  <Droplets className="w-4 h-4 text-cyan-300" />
                  <span className="font-mono font-semibold text-white">
                    {currentDayForecast.humidity}
                  </span>
                  <span className="text-[10px] text-neutral-400">Độ ẩm</span>
                </div>

                <div className="flex flex-col items-center text-center gap-1">
                  <Gauge className="w-4 h-4 text-cyan-300" />
                  <span className="font-mono font-semibold text-white">
                    {currentDayForecast.gust}
                  </span>
                  <span className="text-[10px] text-neutral-400">Gió giật</span>
                </div>
              </div>
            </div>

            {/* Environmental & Deep Work Metrics */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider">
                  <SunDim className="w-3.5 h-3.5 text-amber-400" />
                  <span>Chỉ số UV</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-white font-mono">
                  {currentDayForecast.uvIndex}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Chất lượng khí</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-white font-mono">
                  {currentDayForecast.airQuality}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Tầm nhìn xa</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-white font-mono">
                  {currentDayForecast.visibility}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>Bình minh / Lặn</span>
                </div>
                <div className="text-[11px] font-bold text-white font-mono">
                  {currentDayForecast.sunrise} - {currentDayForecast.sunset}
                </div>
              </div>
            </div>

            {/* Hourly Snapshot for the selected day */}
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-neutral-400 px-1 flex items-center justify-between">
                <span>Dự Báo Theo Giờ ({currentDayForecast.dayName})</span>
                <span className="text-[10px] text-cyan-400 font-mono">
                  {currentDayForecast.dateLabel}
                </span>
              </div>

              <div className="grid grid-cols-6 gap-1 p-2 rounded-2xl bg-black/25 border border-white/10">
                {currentDayForecast.hourly.map((h) => (
                  <div
                    key={h.time}
                    className="flex flex-col items-center gap-1 text-center py-1 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <span className="text-[10px] text-neutral-400 font-mono">
                      {h.time}
                    </span>
                    {renderWeatherIcon(h.icon, 'w-4 h-4')}
                    <span className="text-xs font-bold font-mono text-white">
                      {h.temp}°
                    </span>
                    <span className="text-[9px] text-cyan-300 font-mono">
                      {h.rainChance}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Button Link to Study Nook */}
            {onOpenStudyNook && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenStudyNook();
                }}
                className="w-full py-3 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Học Tập Cùng Âm Thanh Thời Tiết</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
