import { Field, Focusable, Dropdown } from '@decky/ui'
import { DateObj, DateIncludes, ThresholdCondition, FilterOptionsProps } from '@types'
import { getDateFilterDisplayData, getTimeframeOptions, getEarlyLateThresholdOptions } from '@utils'
import { useState } from 'react'
import { DateSelection, DatePicker } from '../../generic/DatePickers'
import { EnhancedSelectorTransparencyMode, EnhancedSelectorFocusRingMode } from '../../generic/EnhancedSelector'
import { Slider } from '../../generic/Slider'

type DateFilterMode = DateIncludes | 'byDaysAgo' | 'byUnknown'

/**
 * The options for a date filter.
 */
export const DateFilterOptions = ({
    index,
    setContainingGroupFilters,
    filter,
    containingGroupFilters,
}: FilterOptionsProps<'last played' | 'release date' | 'purchase date'>) => {
    const dateFilterType = filter.type
    const [mode, setMode] = useState<DateFilterMode>(
        filter.params.isUnknown
            ? 'byUnknown'
            : filter.params.daysAgo !== undefined
              ? 'byDaysAgo'
              : filter.params.date && filter.params.date.day === undefined
                ? filter.params.date.month === undefined
                    ? DateIncludes.yearOnly
                    : DateIncludes.monthYear
                : DateIncludes.dayMonthYear
    )
    const [date, setDate] = useState<DateObj | undefined>(
        mode === 'byDaysAgo' || mode === 'byUnknown' ? undefined : filter.params.date
    )
    const [thresholdType, setThresholdType] = useState<ThresholdCondition>(filter.params.condition)
    const [daysAgo, setDaysAgo] = useState<number>(filter.params.daysAgo ?? 30)
    const byDaysAgo = mode === 'byDaysAgo'
    const byUnknown = mode === 'byUnknown'

    function onDateChange(dateSelection: DateSelection) {
        const updatedFilter = { ...filter }
        updatedFilter.params.date = dateSelection.data
        const updatedFilters = [...containingGroupFilters]
        updatedFilters[index] = updatedFilter
        setContainingGroupFilters(updatedFilters)
        setDate(dateSelection.data)
    }

    function onThreshTypeChange({ data: threshType }: { data: ThresholdCondition }) {
        const updatedFilter = { ...filter }
        updatedFilter.params.condition = threshType
        const updatedFilters = [...containingGroupFilters]
        updatedFilters[index] = updatedFilter
        setContainingGroupFilters(updatedFilters)
        setThresholdType(threshType)
    }

    function onModeChange({ data: nextMode }: { data: DateFilterMode }) {
        const params = { ...filter.params }
        delete params.daysAgo
        delete params.isUnknown

        if (nextMode === 'byDaysAgo' || nextMode === 'byUnknown' || byDaysAgo || byUnknown) {
            delete params.date
            setDate(undefined)
        }
        if (nextMode === 'byDaysAgo') params.daysAgo = daysAgo
        if (nextMode === 'byUnknown') params.isUnknown = true

        const updatedFilters = [...containingGroupFilters]
        updatedFilters[index] = { ...filter, params }
        setContainingGroupFilters(updatedFilters)
        setMode(nextMode)
    }

    function onSliderChange(value: number) {
        const updatedFilter = { ...filter }
        updatedFilter.params.daysAgo = value
        const updatedFilters = [...containingGroupFilters]
        updatedFilters[index] = updatedFilter
        setContainingGroupFilters(updatedFilters)
        setDaysAgo(value)
    }

    return (
        <Field
            label={getDateFilterDisplayData(dateFilterType, date, byDaysAgo ? daysAgo : undefined, byUnknown, thresholdType)}
            description={
                <Focusable style={{ display: 'flex', flexDirection: 'row' }}>
                    {byUnknown ? null : byDaysAgo ? (
                        <Slider value={daysAgo} min={0} max={3000} onChange={onSliderChange} />
                    ) : (
                        <DatePicker
                            focusDropdowns={true}
                            modalType='simple'
                            buttonContainerStyle={{ flex: 1 }}
                            onChange={onDateChange}
                            dateIncludes={mode}
                            selectedDate={date}
                            toLocaleStringOptions={{ dateStyle: 'long' }}
                            animate={true}
                            transparencyMode={EnhancedSelectorTransparencyMode.selection}
                            focusRingMode={EnhancedSelectorFocusRingMode.transparentOnly}
                        />
                    )}
                    <div
                        style={
                            byUnknown
                                ? {
                                      width: '100%',
                                  }
                                : { margin: '0 10px' }
                        }
                    >
                        <Dropdown
                            rgOptions={getTimeframeOptions()}
                            selectedOption={mode}
                            onChange={onModeChange}
                        />
                    </div>
                    {!byUnknown && (
                        <div>
                            <Dropdown
                                rgOptions={getEarlyLateThresholdOptions()}
                                selectedOption={thresholdType}
                                onChange={onThreshTypeChange}
                            />
                        </div>
                    )}
                </Focusable>
            }
        />
    )
}
