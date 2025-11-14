import React, { useState, useEffect, useCallback, useMemo } from 'react'
import classNames from 'classnames'
import {
	HiOutlineChevronDoubleLeft,
	HiOutlineDotsHorizontal,
	HiChevronDoubleRight
} from 'react-icons/hi'

const PAGER_COUNT = 7;

const NextMore = ({ className, onArrow }) => {

	const [quickNextArrowIcon, setQuickNextArrowIcon] = useState(false)

	return (
		<li
			className={className}
			onMouseEnter={() => { setQuickNextArrowIcon(true) }}
			onMouseLeave={() => { setQuickNextArrowIcon(false) }}
			onClick={() => onArrow('nextMore')}
		>
			{quickNextArrowIcon ? <HiChevronDoubleRight /> : <HiOutlineDotsHorizontal />}
		</li>
	)
}

const PrevMore = ({ className, onArrow }) => {

	const [quickPrevArrowIcon, setQuickPrevArrowIcon] = useState(false)

	return (
		<li
			className={className}
			onMouseEnter={() => { setQuickPrevArrowIcon(true) }}
			onMouseLeave={() => { setQuickPrevArrowIcon(false) }}
			onClick={() => onArrow('prevMore')}
		>
			{quickPrevArrowIcon ? <HiOutlineChevronDoubleLeft /> : <HiOutlineDotsHorizontal />}
		</li>
	)
}

const Pagers = props => {

	const {
		pageCount,
		currentPage,
		onChange,
		pagerClass
	} = props

	const [showPrevMore, setShowPrevMore] = useState(false)
	const [showNextMore, setShowNextMore] = useState(false)

	// useEffect(() => {
	// 	if (pageCount > PAGER_COUNT) {
	// 		if (currentPage > PAGER_COUNT - 2) {
	// 			setShowPrevMore(true)
	// 		}
	// 		if (currentPage < pageCount - 2) {
	// 			setShowNextMore(true)
	// 		}
	// 		if(currentPage >= pageCount - 3 && currentPage <= pageCount) {
	// 			setShowNextMore(false)
	// 		}
	// 		if(currentPage >= 1 && currentPage <= 4) {
	// 			setShowPrevMore(false)
	// 		}
	// 	} else {
	// 		setShowPrevMore(false)
	// 		setShowNextMore(false)
	// 	}

	// }, [currentPage, pageCount])


	const onPagerClick = (value, e) => {

		e.preventDefault()
		let newPage = value

		if (newPage < 1) {
			newPage = 1
		}
		if (newPage > pageCount) {
			newPage = pageCount
		}

		if (newPage !== currentPage) {
			onChange(newPage)
		}
	}


	const onArrowClick = useCallback(e => {
		let newPage = currentPage
		if (e === 'nextMore') {
			newPage = currentPage + 5
		}
		if (e === 'prevMore') {
			newPage = currentPage - 5
		}
		onChange(newPage)
	}, [currentPage, onChange])

	// const getPages = useMemo(() => {
	// 	const pagerArray = []
	// 	if (showPrevMore && !showNextMore) {
	// 		const startPage = pageCount - (PAGER_COUNT - 2)
	// 		for (let i = startPage; i < pageCount; i++) {
	// 			pagerArray.push(i)
	// 		}
	// 	} else if (!showPrevMore && showNextMore) {
	// 		for (let i = 2; i < PAGER_COUNT; i++) {
	// 			pagerArray.push(i)
	// 		}
	// 	} else if (showPrevMore && showNextMore) {
	// 		const offset = Math.floor(PAGER_COUNT / 2) - 1
	// 		const maxRange = currentPage >= pageCount - 2 && currentPage <= pageCount
	// 		for (let i = currentPage - offset; i <= currentPage + (maxRange ? 0 : offset); i++) {
	// 			pagerArray.push(i)
	// 		}
	// 	} else {
	// 		for (let i = 2; i < pageCount; i++) {
	// 			pagerArray.push(i)
	// 		}
	// 	}
	// 	if(pagerArray.length > (PAGER_COUNT - 2)) {
	// 		return []
	// 	}

	// 	return pagerArray
	// }, [showPrevMore, showNextMore, currentPage, pageCount])

	const getPagerClass = index => {
		return classNames(pagerClass.default, currentPage === index ? pagerClass.active : pagerClass.inactive)
	}


	// const getPages = useMemo(() => {
	// 	const pagerArray = [];
	// 	if (pageCount <= PAGER_COUNT) {
	// 		// Show all pages if total pages are less than or equal to 7
	// 		for (let i = 2; i < pageCount; i++) {
	// 			pagerArray.push(i);
	// 		}
	// 	} else {
	// 		// Show only 2 and 3, then ellipsis, then last page
	// 		pagerArray.push(2, 3);
	// 	}
	// 	return pagerArray;
	// }, [pageCount]);
	// useEffect(() => {
	// 	if (pageCount > PAGER_COUNT) {
	// 		setShowPrevMore(false);
	// 		setShowNextMore(true);
	// 	} else {
	// 		setShowPrevMore(false);
	// 		setShowNextMore(false);
	// 	}
	// }, [pageCount]);


	const getPages = useMemo(() => {
		const pagerArray = [];
		if (pageCount <= PAGER_COUNT) {
			// Show all pages if small
			for (let i = 2; i < pageCount; i++) {
				pagerArray.push(i);
			}
		} else {
			if (currentPage <= 3) {
				// Near beginning: show 2, 3
				pagerArray.push(2, 3);
			} else if (currentPage >= pageCount - 2) {
				// Near end: show pageCount -2, -1
				pagerArray.push(pageCount - 2, pageCount - 1);
			} else {
				// In middle: show currentPage -1, currentPage, currentPage +1
				pagerArray.push(currentPage - 1, currentPage, currentPage + 1);
			}
		}
		return pagerArray;
	}, [pageCount, currentPage]);
	useEffect(() => {
		if (pageCount > PAGER_COUNT) {
			setShowPrevMore(currentPage > 4); // Show "..." before pages if current > 4
			setShowNextMore(currentPage < pageCount - 3); // Show "..." after pages if current < pageCount - 3
		} else {
			setShowPrevMore(false);
			setShowNextMore(false);
		}
	}, [pageCount, currentPage]);







	return (
		<ul>
			{
				pageCount > 0 &&
				<li className={getPagerClass(1)} onClick={e => onPagerClick(1, e)} tabIndex="0">
					1
				</li>
			}
			{
				showPrevMore
				&&
				<PrevMore
					onArrow={arrow => onArrowClick(arrow)}
					className={classNames(pagerClass.default, pagerClass.inactive)}
				/>
			}
			{

				getPages.map((pager, index) => {
					return (
						<li key={index} className={getPagerClass(pager)} onClick={e => onPagerClick(pager, e)} tabIndex="0">
							{pager}
						</li>
					)
				})

			}
			{
				showNextMore
				&&
				<NextMore
					onArrow={arrow => onArrowClick(arrow)}
					className={classNames(pagerClass.default, pagerClass.inactive)}
				/>
			}
			{pageCount > 1 &&
				<li className={getPagerClass(pageCount)} onClick={e => onPagerClick(pageCount, e)} tabIndex="0">
					{pageCount}
				</li>
			}
		</ul>
	)
}

export default Pagers
