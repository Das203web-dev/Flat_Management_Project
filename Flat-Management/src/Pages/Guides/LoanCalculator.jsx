import React, { useState, useRef, useEffect } from 'react';
import loanPageBannerImg from '../../assets/images/AddPropertyPAgeImage/365706.jpg';
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";
import DynamicTitle from '@/components/shared_components/DynamicTitle';
import ErrorMessage from '@/components/PageComponents/GuidesPage/ErrorMessage';

const LoanCalculator = () => {
    const [formattedValue, setFormattedValue] = useState(''); //state for money formatting
    const [totalMoney, setTotalMoney] = useState(""); //state for getting the total price
    const [loanPeriod, setLoanPeriod] = useState(''); //state for getting the loan period or years
    const [dropdown, setDropdown] = useState(false); //state for handling drop down toggle
    const [downPayment, setDownPayment] = useState(''); //downpayment field value displaying state
    const [activeButton, setActiveButton] = useState(null); // New state for active button
    const [interest, setInterest] = useState(''); //interest field displaying state 
    const [downPaymentDropDown, setDownPaymentDropDown] = useState(false); //downpayment dropdown state
    const [errorMessage, setErrorMessage] = useState(''); //state for handling error message
    const [loanInfo, setLoanInfo] = useState({}); //state for storing whole loanInfos
    const [loanAmount, setLoanAmount] = useState(''); //state for setting the loan amount after down payment
    const [finalLoanAmount, setFinalLoanAmount] = useState(''); //state for storing the downpayment
    const [formatFinalLoanAmount, setFormatFinalLoanAmount] = useState(''); //state for formatted loan amount after down payment
    const [downPaymentPercentValue, setDownPaymentPercentValue] = useState('')//storing the down payment percent value
    const [showPaymentDetails, setShowPaymentDetails] = useState(false); //payment details state for managing when to display this section 
    const [monthlyInstallment, setMonthlyInstallment] = useState(''); //string monthly installment data here 
    const [monthlyInstallmentFormat, setMonthlyInstallmentFormat] = useState('') //this state is for formatting the monthly installment amount
    const [interestBreakDown, setInterestBreakDown] = useState('')
    const [principalBreakDown, setPrincipalBreakDown] = useState('')

    const paymentDetailsRef = useRef(null); // Create a ref for the payment details section

    const loanYears = [];
    for (let i = 5; i <= 30; i++) {
        loanYears.push(i);
    }
    const downPaymentPercent = [];
    for (let i = 5; i <= 50; i += 5) {
        downPaymentPercent.push(i);
    }

    useEffect(() => {
        if (!totalMoney) {
            setDownPayment('Please enter property price first');
        } else {
            setDownPayment('');
        }
    }, [totalMoney]);

    const handleCalculate = (e) => {
        e.preventDefault();
        const form = e.target;
        const propertyPrice = form.propertyPrice.value;
        const loanPeriod = form.loanPeriod.value;
        const interestRate = form.interestRate.value;
        const downPaymentValue = downPayment;


        if (!propertyPrice) {
            setErrorMessage("Price is required");
            return;
        } else {
            const loanAmountAfterDownPayment = parseFloat(propertyPrice) - loanAmount;
            setFinalLoanAmount(loanAmountAfterDownPayment);

            const loanPeriodSplit = loanPeriod.split(" ")[0];

            const monthlyInterest = (interestRate / 100) / 12;

            const totalPayment = loanPeriodSplit * 12;

            // console.log(monthlyInterest, totalPayment);
            const loanPaymentFormula = Math.pow(1 + monthlyInterest, totalPayment) - 1;
            // console.log(loanPaymentFormula);
            const monthlyPaymentWithoutInterest = loanAmountAfterDownPayment / totalPayment;
            console.log(monthlyPaymentWithoutInterest); //without interest amount
            const monthlyPayment = parseInt((loanAmountAfterDownPayment * monthlyInterest * Math.pow(1 + monthlyInterest, totalPayment)) / loanPaymentFormula); //with interest amount
            const gettingPrincipalAmountMonthly = monthlyPayment - monthlyPaymentWithoutInterest
            console.log(gettingPrincipalAmountMonthly);

            setMonthlyInstallment(monthlyPayment);
            const installmentFormat = formatCurrency(monthlyPayment);
            setMonthlyInstallmentFormat(installmentFormat);
            const finalLoanAmount = formatCurrency(loanAmountAfterDownPayment);
            setFormatFinalLoanAmount(finalLoanAmount);


            // amortization scheduling 
            let balance = loanAmountAfterDownPayment;
            let totalInterestPaid = 0;
            let totalPrincipalPaid = 0;

            const breakdown = [];
            for (let i = 0; i < totalPayment; i++) {
                const interestPayment = balance * monthlyInterest;
                const principalPayment = monthlyPayment - interestPayment;

                totalInterestPaid = totalInterestPaid + interestPayment;
                totalPrincipalPaid = totalPrincipalPaid + principalPayment;

                balance = balance - principalPayment;
                breakdown.push({
                    month: i + 1,
                    interestPayment: parseInt(interestPayment),
                    principalPayment: parseInt(principalPayment),
                    remainingBalance: parseInt(balance)
                });
            }
            const totalPaid = totalInterestPaid + totalPrincipalPaid;
            const interestPercentage = parseInt((totalInterestPaid / totalPaid) * 100);
            const principalPercentage = parseInt((totalPrincipalPaid / totalPaid) * 100);

            setInterestBreakDown(interestPercentage);
            setPrincipalBreakDown(principalPercentage);


            const loanDetails = {
                propertyPrice,
                interestRate,
                loanPeriod,
                loanAmountAfterDownPayment,
                downPaymentValue,
                monthlyPayment


            };
            setLoanInfo(loanDetails);
            setShowPaymentDetails(true);
            setErrorMessage("");

            // Scroll to the payment details section
            setTimeout(() => {
                paymentDetailsRef.current.scrollIntoView({ behavior: 'smooth' });
            }, 300); // Delay to ensure the section is displayed before scrolling
        }
    };

    const formatCurrency = (value) => {
        const number = parseInt(value, 10);
        if (isNaN(number)) return '';

        if (number >= 10000000) {
            return (number / 10000000) + ' Crore';
        } else if (number >= 100000) {
            return (number / 100000) + ' Lakh';
        } else if (number >= 1000) {
            return (number / 1000) + ' Thousand';
        }
        return number.toString();
    };

    const handlePriceValue = (e) => {
        const propertyPrice = parseFloat(e.target.value);
        if (!propertyPrice) {
            setErrorMessage("Price is required");
            return;
        } else {
            setTotalMoney(propertyPrice);
            const formatted = formatCurrency(propertyPrice);
            setFormattedValue(formatted);
            setErrorMessage("");
        }
    };

    const handleLoanYear = (value, index) => {
        setLoanPeriod(value);
        setActiveButton(index); // Set active button index
        setDropdown(false);
    };

    const handleDownPayment = (value, index) => {
        if (!totalMoney) {
            setErrorMessage("please provide price");
            return;
        }
        setDownPaymentPercentValue(value)
        const downPaymentIs = (totalMoney * (value / 100));
        setLoanAmount(downPaymentIs);
        const formatControl = formatCurrency(downPaymentIs);
        setDownPayment(formatControl);
        setActiveButton(index);
        setDownPaymentDropDown(false);
    };

    const handleInterest = (e) => {
        const interest = e.target.value;
        console.log(interest);
        setInterest(interest);
    };

    const breakdownStyles = {
        container: {
            display: 'flex',
            height: '30px',
            marginTop: '10px',
            borderRadius: '5px',
            overflow: 'hidden',
        },
        interest: {
            backgroundColor: '#ff6666', // Color for interest
            height: '100%',
        },
        principal: {
            backgroundColor: '#66b3ff', // Color for principal
            height: '100%',
        },
    };

    // console.log(loanInfo?.propertyPrice);

    return (
        <div>
            <DynamicTitle title={'Loan Calculator'}></DynamicTitle>
            <section className='w-full bg-cover bg-no-repeat bg-center h-[600px] relative' style={{ backgroundImage: `url(${loanPageBannerImg})` }}>
                <div className='bg-black w-full h-full absolute bg-opacity-30'></div>
                <div className='flex flex-col md:flex-row justify-between items-center absolute p-8 md:p-0 top-1/2 md:top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full md:w-4/5 mx-auto gap-10'>
                    <div className='text-white w-full space-y-5 text-center md:text-left'>
                        <h1 className='md:text-6xl text-3xl shadowText'>Loan Calculator</h1>
                        <p className='shadowText md:text-2xl text-xl text-white font-bold'>Calculate Home Loan For Properties in Bangladesh</p>
                    </div>
                    <div className='w-full flex md:justify-end justify-center'>
                        <form className='md:w-3/4 w-full flex flex-col space-y-5 relative' onSubmit={handleCalculate}>
                            {/* price input  */}
                            <div className='flex flex-col bg-white bg-opacity-85 rounded-md p-2 w-full relative'>
                                <label className='uppercase text-sm font-medium mb-1 text-slate-500' htmlFor="property_price">Property Price</label>
                                <div className='flex'>
                                    <input
                                        onChange={handlePriceValue}
                                        name='propertyPrice'
                                        className='border-none focus:outline-none w-full text-black font-normal text-sm bg-transparent'
                                        type="text" />
                                    {formattedValue &&
                                        <p className='w-full text-base text-right text-black'>BDT {formattedValue}</p>
                                    }
                                    {errorMessage &&
                                        <ErrorMessage errorMessage={errorMessage}></ErrorMessage>
                                    }
                                </div>
                            </div>
                            {/* loan period  */}
                            <div className='flex flex-col bg-white bg-opacity-85 rounded-md p-2 md:w-full relative'>
                                <label className='uppercase text-sm font-medium mb-1 text-slate-500' htmlFor="loan_period">Loan Period</label>
                                <div className='flex z-0'>
                                    <input
                                        value={loanPeriod ? loanPeriod + " years" : ""}
                                        name='loanPeriod'
                                        className='border-none focus:outline-none w-full text-black font-normal text-sm bg-transparent'
                                        type="text"
                                        readOnly />
                                    <div onClick={() => setDropdown(!dropdown)} className='w-full flex justify-end cursor-pointer'>
                                        {dropdown ?
                                            <IoMdArrowDropup className='text-xl'></IoMdArrowDropup> : <IoMdArrowDropdown className='text-xl'></IoMdArrowDropdown>
                                        }
                                    </div>
                                </div>
                                {dropdown && (
                                    <div className='absolute left-0 top-full flex flex-col overflow-y-scroll h-48 rounded-md w-full bg-white z-10'>
                                        {loanYears.map((year, index) => (
                                            <button
                                                onClick={() => handleLoanYear(year, index)}
                                                className={`border-slate-300 border-b-[0.5px] py-1 hover:bg-[#6633ff] hover:text-white ${activeButton === index ? 'bg-[#6633ff] text-white' : ''}`}
                                                key={index}
                                            >
                                                {year} years
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            {/* down payment field  */}
                            <div className='flex flex-col bg-white bg-opacity-85 rounded-md p-2 md:w-full relative'>
                                <label className='uppercase text-sm font-medium mb-1 text-slate-500' htmlFor="loan_period">Down Payment</label>
                                <div className='flex z-0'>
                                    <input
                                        value={downPayment && formattedValue ? downPayment : 'Please enter property price first'} name='downPayment' className='border-none focus:outline-none w-full text-black font-normal text-sm bg-transparent' type="text" readOnly />
                                    <div onClick={() => setDownPaymentDropDown(!downPaymentDropDown)} className='w-full flex justify-end cursor-pointer'>
                                        {downPaymentDropDown ? <IoMdArrowDropup className='text-xl'></IoMdArrowDropup> : <IoMdArrowDropdown className='text-xl'></IoMdArrowDropdown>}
                                    </div>
                                </div>
                                {downPaymentDropDown && formattedValue && (
                                    <div className='absolute left-0 top-full flex flex-col overflow-y-scroll h-48 rounded-md w-full bg-white z-10'>
                                        {downPaymentPercent.map((payment, index) => (
                                            <button
                                                onClick={() => handleDownPayment(payment, index)}
                                                className={`border-slate-300 border-b-[0.5px] py-1 hover:bg-[#6633ff] hover:text-white ${activeButton === index ? 'bg-[#6633ff] text-white' : ''}`}
                                                key={index}
                                            >
                                                {payment} %
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            {/* interest field  */}
                            <div className='flex flex-col bg-white bg-opacity-85 rounded-md p-2 md:w-full relative'>
                                <label className='uppercase text-sm font-medium mb-1 text-slate-500' htmlFor="loan_period">Interest Rate</label>
                                <div className='flex z-0 gap-5'>
                                    <input onChange={handleInterest} name='interestRate' className='border-none focus:outline-none w-full flex-1 text-black font-normal text-sm bg-transparent py-1' min={0} max={30} step={1} type="range" />
                                    <div className='w-16'>
                                        {interest &&
                                            <p>{interest} %</p>
                                        }
                                    </div>
                                </div>
                            </div>
                            <input className='bg-[#6633ff] py-3 rounded-md text-white text-2xl font-medium' type="submit" value="Calculate" />
                        </form>
                    </div>
                </div>
            </section>
            <section ref={paymentDetailsRef} className={`md:w-4/5 md:p-0 p-8 mx-auto my-20 ${!showPaymentDetails ? "hidden" : "block"}`}>
                <h1 className='text-4xl font-medium mb-5'>Payment Details</h1>
                {/* loan details displaying div  */}
                <div className='flex lg:flex-row flex-col gap-10 w-full justify-between bg-slate-100 md:p-10 p-2 rounded-md'>

                    <div className='flex w-full '>
                        <table className='flex-1'>
                            <tbody className='text-wrap font-mono text-sm md:text-lg  text-[#000000b2]'>
                                <tr className='border-b-[.5px] border-black md:border-0 h-10 md:h-auto'>
                                    <td className='text-nowrap'>Property Price :</td>
                                    <td>BDT <span className='font-medium'>{loanInfo?.propertyPrice}</span></td>
                                    <td>{formattedValue}</td>
                                </tr>
                                <tr className='border-b-[.5px] border-black md:border-0 h-16 md:h-auto'>
                                    <td className='text-nowrap'>Down Payment :</td>
                                    <td>BDT <span>{loanAmount}</span></td>
                                    <td>{downPayment} ({downPaymentPercentValue}%)</td>
                                </tr>
                                <tr className='border-b-[.5px] border-black md:border-0 h-16 md:h-auto'>
                                    <td className='text-nowrap'>Loan Amount :</td>
                                    <td>BDT <span>{loanInfo?.loanAmountAfterDownPayment}</span></td>
                                    <td>{formatFinalLoanAmount}</td>
                                </tr>
                                <tr className='border-b-[.5px] border-black md:border-0 h-16 md:h-auto'>
                                    <td className='text-nowrap'>Loan Period :</td>
                                    <td>{loanInfo?.loanPeriod}</td>
                                    <td></td>
                                </tr>
                                <tr className='border-b-[.5px] border-black md:border-0 h-16 md:h-auto'>
                                    <td className='text-nowrap'>Interest Rate :</td>
                                    <td>{loanInfo?.interestRate}%</td>
                                    <td></td>
                                </tr>
                                <tr className='border-b-[.5px] border-black md:border-0 h-16 md:h-auto'>
                                    <td className='text-nowrap'>Monthly Payment :</td>
                                    <td>BDT <span>{loanInfo?.monthlyPayment}</span></td>
                                    <td>{monthlyInstallmentFormat}</td>
                                </tr>
                                {/* <tr className='w-full bg-blue-700'>
                                    <td>Payment Breakdown :</td>
                                    <td>{interestBreakDown} {principalBreakDown}</td>
                                </tr> */}
                            </tbody>
                        </table>
                    </div>


                    <div className='flex flex-col md:flex-row lg:flex-col gap-10 justify-end'>
                        <div className='space-y-5 text-left lg:text-right'>
                            <h1 className='text-lg font-semibold  uppercase text-[#000000] text-nowrap leading-loose'><span>monthly installment</span> <br /> BDT<span className='font-medium text-4xl ml-2'>{monthlyInstallment}</span></h1>
                            <p className='text-xl text-[#00000058]'>BDT {monthlyInstallmentFormat} approx</p>
                        </div>
                        <div className='flex justify-end '>
                            <div className='w-full md:w-[0.5px] h-0.5 md:h-full lg:w-full lg:h-0.5 bg-[#00000060]'></div>
                        </div>
                        <div className='space-y-5 text-right'>
                            <h1 className='text-lg font-semibold uppercase text-[#000000] text-nowrap leading-loose'><span>requested loan amount</span> <br />BDT<span className='font-medium text-4xl ml-2'>{finalLoanAmount}</span></h1>
                            <p className='text-xl text-[#00000058]'>BDT {formatFinalLoanAmount} approx</p>
                        </div>
                    </div>
                </div>
                <div className='bg-slate-100 m-0 md:px-10 md:pb-10 px-2 pb-2'>
                    <div className='md:w-1/2 flex flex-col'>
                        <p>Payment Breakdown:</p>
                        <div style={breakdownStyles.container}>
                            <div
                                style={{
                                    ...breakdownStyles.interest,
                                    width: `${interestBreakDown}%`
                                }}
                            />
                            <div
                                style={{
                                    ...breakdownStyles.principal,
                                    width: `${principalBreakDown}%`
                                }}
                            />
                        </div>
                        <div className='flex justify-between text-sm'>
                            <span>Interest: {interestBreakDown}%</span>
                            <span>Principal: {principalBreakDown}%</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LoanCalculator;
