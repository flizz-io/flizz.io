import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import slugify from 'slugify';
import { format, formatDistanceToNow } from 'date-fns';

export const cn = (...inputs: ClassValue[]) => {
	return twMerge(clsx(inputs));
};

export const generateSlug = (name: string) => {
	return `${slugify(name, { lower: true, strict: true, remove: /[*+~.()'"!:@#]/g })}`;
};

export const capitalize = (text: string) => {
	if (!text || typeof text !== 'string') return '';
	const str = text.split(' ');
	const newStr = str.map(
		(word: string) =>
			word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
	);
	return newStr.join(' ');
};

// getNameFallback logic.
// get initials according to rules:
// 1 word -> first letter
// 2 words -> first letters of both
// >2 words -> first letter of first and last word
export const getNameFallback = (fullName: string) => {
	if (!fullName) return '';
	const parts = fullName.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return '';
	const firstLetter = Array.from(parts[0])[0]?.toUpperCase() ?? '';
	if (parts.length === 1) return firstLetter;
	const lastLetter =
		Array.from(parts[parts.length - 1])[0]?.toUpperCase() ?? '';
	return `${firstLetter}${lastLetter}`;
};

export const isEmptyObject = (obj: object) => {
	if (!obj) return true;
	if (Object.keys(obj)?.length > 0) return false;
	else return true;
};

/**
 * Numerify a number with suffix
 * @param {number} value // number value to be formated | required: true
 * @return {string}
 */
export const numerify = (value: number): string => {
	if (!value) return '0';

	if (Number(value) < 1000) return value.toString();

	const numValue: string = value.toString().replace(/[^0-9.]/g, '');
	const num = Number(numValue);

	const si = [
		{ v: 1e3, s: 'K' },
		{ v: 1e6, s: 'M' },
		{ v: 1e9, s: 'B' },
		{ v: 1e12, s: 'T' },
		{ v: 1e15, s: 'P' },
		{ v: 1e18, s: 'E' }
	];

	let index;

	for (index = si.length - 1; index > 0; index--) {
		if (num >= si[index].v) {
			break;
		}
	}
	return (
		(num / si[index].v)
			.toFixed(2)
			.replace(/\.0+$|(\.[0-9]*[1-9])0+$/, '$1') + si[index].s
	);
};

/**
 * Time from now
 * @param {string} dateTime // date time value to be formated | required: true
 // date time value to be formated | required: true
 // postfix to be added to the value | required: false | default: ' ago'
 * @param {string} options // prefix to be added to the value | required: false | default: ''
 * @return {string}
 */
export const timeFromNow = (
	dateTime: string,
	options: {
		postfix?: string;
		prefix?: string;
	} = {
		postfix: ' ago',
		prefix: ''
	}
): string => {
	try {
		if (!dateTime) return '';
		const prefix = options.prefix ? `${options.prefix} ` : '';
		const postfix = options.postfix ? ` ${options.postfix}` : '';

		const date = new Date(dateTime);
		return `${prefix}${formatDistanceToNow(date)}${postfix}`;
	} catch (error) {
		console.error('Error in timeFromNow:', error);
		return '';
	}
};

/**
 * Format date time
 * @param {string} dateTime // date time value to be formated | required: true
 * @param {string} dateFormat // date format to be used | required: false | default: 'yyyy-MM-dd HH:mm:ss'
 * @return {string}
 */
export const formatDateTime = (
	dateTime: string,
	options?: {
		dateFormat?: string; // 'yyyy-MM-dd HH:mm:ss'
	}
): string => {
	try {
		if (!dateTime) return '';
		const date = new Date(dateTime);
		const dateFormat = options?.dateFormat ?? 'do MMM, yyyy | hh:mm a';
		return format(date, dateFormat);
	} catch (error) {
		console.error('Error in formatDateTime:', error);
		return '';
	}
};

/**
 * Generate UUID v4
 * @return {string}
 */
export const uuidv4 = (): string => {
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
		const r = (Math.random() * 16) | 0;
		const v = c === 'x' ? r : (r & 0x3) | 0x8;
		return v.toString(16);
	});
};
